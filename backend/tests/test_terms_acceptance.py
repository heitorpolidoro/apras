"""Accepting the Terms of Use and the Privacy Policy at signup.

Signup refuses an account without `accept_terms: true` and stamps the
accepted version and the moment of acceptance on the new `user` row, so the
platform can show which text each holder was given (LGPD).
"""

import pytest
from fastapi.testclient import TestClient
from sqlmodel import Session, select

from app.core.legal import TERMS_VERSION
from app.models.user import User

SIGNUP = "/api/v1/auth/signup"


def _body(**overrides) -> dict:
    return {
        "email": "terms@test.com",
        "full_name": "Terms Holder",
        "password": "Password123!",
        "cpf": "52998224725",
        **overrides,
    }


@pytest.mark.parametrize(
    "accept_terms",
    [None, False],
    ids=["missing", "false"],
)
def test_signup_without_accepting_the_terms_is_422_and_creates_nothing(
    client: TestClient, session: Session, accept_terms
):
    body = _body() if accept_terms is None else _body(accept_terms=accept_terms)

    response = client.post(SIGNUP, json=body)

    assert response.status_code == 422
    assert "accept_terms" in response.text
    assert (
        session.exec(select(User).where(User.email == "terms@test.com")).first() is None
    )


def test_signup_accepting_the_terms_stamps_the_version_and_the_moment(
    client: TestClient, session: Session
):
    response = client.post(SIGNUP, json=_body(accept_terms=True))

    assert response.status_code == 200
    session.expire_all()
    user = session.exec(select(User).where(User.email == "terms@test.com")).one()
    assert user.terms_version == TERMS_VERSION
    assert user.terms_accepted_at is not None
    assert user.terms_accepted_at.tzinfo is None
