"""The version of the legal documents an account accepts.

The Terms of Use and the Privacy Policy are the two Markdown files under
``frontend/src/features/legal/content/``; both carry this same version in
their header. Bump it whenever either text changes in a way users must
accept again, and the new value is what signup and invitation acceptance
stamp on ``user.terms_version`` from then on.
"""

TERMS_VERSION = "2026-12-15"
