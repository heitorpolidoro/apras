"""User schemas for Pydantic validation."""

import re
from typing import Literal
from uuid import UUID

from pydantic import (
    ConfigDict,
    EmailStr,
    Field,
    computed_field,
    field_validator,
)

from app.core.password_policy import BCRYPT_MAX_PASSWORD_BYTES
from app.schemas.base import ApiModel
from app.schemas.role import RoleRead
from app.schemas.tenant import TenantMembershipSummary

#: A CPF is 11 digits: 9 base digits plus the two check digits.
CPF_DIGITS = 11
#: The check-digit algorithm maps a remainder below this to 0.
CPF_CHECK_REMAINDER_FLOOR = 2


#: `UserCreate`'s password floor, shared so no second path can set a lower one.
PASSWORD_MIN_LENGTH = 8


def _validate_cpf_digits(cpf_digits: str) -> bool:
    """Return True if the 11-digit CPF string passes the check-digit algorithm."""
    if len(cpf_digits) != CPF_DIGITS or not cpf_digits.isdigit():
        return False
    # Reject all-same-digit CPFs
    if len(set(cpf_digits)) == 1:
        return False
    # First check digit
    total = sum(int(cpf_digits[i]) * (10 - i) for i in range(9))
    d1 = 0 if (total % 11) < CPF_CHECK_REMAINDER_FLOOR else 11 - (total % 11)
    if d1 != int(cpf_digits[9]):
        return False
    # Second check digit
    total = sum(int(cpf_digits[i]) * (11 - i) for i in range(10))
    d2 = 0 if (total % 11) < CPF_CHECK_REMAINDER_FLOOR else 11 - (total % 11)
    return d2 == int(cpf_digits[10])


def normalize_cpf(value: str) -> str:
    """The one CPF rule: strip formatting, check the digits, return the digits.

    Every path that mints a `User` calls this, directly or through
    `UserCreate.validate_cpf`, so the stored spelling is always 11 digits and
    a duplicate-CPF lookup by equality cannot miss because one caller kept
    the dots and another did not.
    """
    digits = re.sub(r"\D", "", value)
    if len(digits) != CPF_DIGITS:
        raise ValueError("CPF must have exactly 11 digits")
    if not _validate_cpf_digits(digits):
        raise ValueError("Invalid CPF")
    return digits


def validate_password_strength(value: str) -> str:
    """The one password rule: 8+ characters with a letter, a digit and a symbol,
    and no more of them than bcrypt can hash.

    Shared for the same reason as `normalize_cpf`: a second copy of the rule
    is a second rule, and the weaker of the two is the one that decides.

    The ceiling is bcrypt's 72-byte key schedule, imported rather than restated
    so the number cannot drift from the hasher that enforces it. It is measured
    in UTF-8 **bytes**, not characters: 72 accented characters are 144 bytes, so
    a character count would let a password through that `get_password_hash`
    then refuses. Before this check existed, bcrypt 4 truncated silently and two
    passwords differing only after byte 72 were the same credential -- both
    hashed alike and both verified; under bcrypt 5 the same input is a
    `ValueError` out of the hasher, i.e. a 500. A 422 here is the only answer
    that is neither.
    """
    if len(value) < PASSWORD_MIN_LENGTH:
        raise ValueError(
            f"Password must have at least {PASSWORD_MIN_LENGTH} characters"
        )
    if len(value.encode("utf-8")) > BCRYPT_MAX_PASSWORD_BYTES:
        raise ValueError(
            f"Password must have at most {BCRYPT_MAX_PASSWORD_BYTES} bytes"
        )
    if not re.search(r"[A-Za-z]", value):
        raise ValueError("Password must contain at least one letter")
    if not re.search(r"\d", value):
        raise ValueError("Password must contain at least one number")
    if not re.search(r"[!@#$%^&*(),.?\":{}|<>]", value):
        raise ValueError("Password must contain at least one symbol")
    return value


class UserBase(ApiModel):
    email: EmailStr
    full_name: str
    phone: str | None = None
    address: str | None = None


class UserCreate(UserBase):
    """The one account-minting body. Signup posts it; the invitation accept
    path (APRAS-71) builds it, so neither can create what the other refuses."""

    password: str = Field(
        ...,
        min_length=PASSWORD_MIN_LENGTH,
        # Characters, where `validate_password_strength` counts bytes: a
        # string of 72 bytes is at most 72 characters, so this rejects
        # nothing the byte rule allows. It is here to put the ceiling in
        # the OpenAPI schema, and to bound the input before the validator.
        max_length=BCRYPT_MAX_PASSWORD_BYTES,
    )
    cpf: str

    @field_validator("cpf")
    @classmethod
    def validate_cpf(cls, v: str) -> str:
        return normalize_cpf(v)

    @field_validator("password")
    @classmethod
    def password_complexity(cls, v: str) -> str:
        return validate_password_strength(v)


class SignupRequest(UserCreate):
    """The signup body: an account, plus the acceptance of the Terms of Use and
    the Privacy Policy (`app/core/legal.py`). `Literal[True]` makes a missing
    or false acceptance a 422 before the handler runs. Kept off `UserCreate`
    because the invitation path builds that model itself and checks
    acceptance on its own request body."""

    accept_terms: Literal[True]


class UserRead(UserBase):
    id: UUID
    is_active: bool
    cpf: str
    roles: list[RoleRead] = []

    model_config = ConfigDict(from_attributes=True)

    @computed_field
    @property
    def username(self) -> str:
        return self.email.split("@")[0]


class UserMeRead(UserRead):
    """``GET /api/v1/auth/me`` only: identity plus the caller's own memberships.

    An additive subclass on purpose, so ``UserRead`` — the response model of
    ``/users/``, ``/auth/signup``, ``/auth/dev-users`` and every admin user
    route — stays untouched and the membership graph is not exposed through
    the user directory (APRAS-38 §3.3).

    ``is_superuser`` is the caller's **own** flag on the caller's **own**
    record (IAM F5, APRAS-49 §8.3). ``UserRead`` still does not carry it:
    telling every authenticated caller of ``GET /users/`` who the superusers
    are is a leak, which is also why §8.4 ships no UI for the grant.
    ``context/tenantState.ts`` is the one consumer — it runs before an acting
    tenant exists and so cannot ask ``/permissions/me``.
    """

    is_superuser: bool = False
    tenants: list[TenantMembershipSummary] = []


class UserContactInfoUpdate(ApiModel):
    """Contact-info-only update schema, used by the Administrator/Manager
    contact-info endpoint. Deliberately has no role/is_active/role_ids/
    full_name/cpf fields so those cannot be set through this schema."""

    phone: str | None = None
    address: str | None = None


class UserUpdate(ApiModel):
    """The admin update surface.

    It carries **no** `role` and **no** `is_superuser` (IAM F5, APRAS-49
    §8.3): `role_ids` is the only field that can widen a target's
    permissions, and `role_service.assert_can_assign_roles` already guards
    it. The global flag has its own superuser-only route (§8.4), so it can
    never ride in on this payload.
    """

    is_active: bool | None = None
    role_ids: list[UUID] | None = None
    full_name: str | None = None
    cpf: str | None = None
    phone: str | None = None
    address: str | None = None

    @field_validator("cpf")
    @classmethod
    def validate_cpf(cls, v: str | None) -> str | None:
        """The same rule `UserCreate` applies, not a second copy of it."""
        return None if v is None else normalize_cpf(v)


class SuperuserUpdate(ApiModel):
    """Body of ``PATCH /api/v1/users/{user_id}/superuser`` (§8.4).

    One field, deliberately its own schema, so the global flag never rides on
    ``UserUpdate`` again.
    """

    is_superuser: bool


class SuperuserRead(ApiModel):
    """Response of the superuser route -- deliberately **not** ``UserRead``.

    It confirms what the caller just wrote without making ``UserRead`` carry
    the flag for every reader of ``GET /users/`` (§8.3).
    """

    id: UUID
    email: EmailStr
    is_superuser: bool

    model_config = ConfigDict(from_attributes=True)
