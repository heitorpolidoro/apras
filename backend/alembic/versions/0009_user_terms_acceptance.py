"""user terms acceptance

Records, on ``user``, which version of the Terms of Use and Privacy Policy an
account accepted and when: two nullable columns, ``terms_version`` and
``terms_accepted_at``. Under the LGPD the platform has to be able to show that
a holder was informed, so signup and invitation acceptance now refuse an
account without ``accept_terms: true`` and stamp both columns.

No backfill and no server default: an account created before this revision
never accepted anything, and ``NULL`` says exactly that. Inventing an
acceptance date for it would be a false record.

An ordinary new revision on top of the head ``0008_module_bundles_backfill``;
no applied revision is edited. ``revision`` is 26 characters, inside
``alembic_version.version_num``'s ``VARCHAR(32)``. This file imports nothing
from ``app/``.

Revision ID: 0009_user_terms_acceptance
Revises: 0008_module_bundles_backfill
Create Date: 2026-12-15 13:30:00.000000

"""

from typing import Sequence, Union

import sqlalchemy as sa

from alembic import op

# revision identifiers, used by Alembic.
revision: str = "0009_user_terms_acceptance"
down_revision: Union[str, Sequence[str], None] = "0008_module_bundles_backfill"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column("user", sa.Column(
        "terms_version", sa.String(), nullable=True))
    op.add_column("user", sa.Column(
        "terms_accepted_at", sa.DateTime(), nullable=True))


def downgrade() -> None:
    op.drop_column("user", "terms_accepted_at")
    op.drop_column("user", "terms_version")
