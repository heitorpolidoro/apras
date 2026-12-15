import type React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface TermsAcceptanceCheckboxProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

/** A legal document, opened in a new tab so the half-filled form survives. */
const DocumentLink: React.FC<{ to: string; label: string }> = ({
  to,
  label,
}) => (
  <Link
    to={to}
    target="_blank"
    rel="noreferrer"
    className="text-primary-text font-medium hover:underline"
  >
    {label}
  </Link>
);

/**
 * The one "I accept the Terms of Use and the Privacy Policy" checkbox, shared
 * by every screen that creates an account (signup and invitation
 * acceptance). Both documents open in a new tab so the half-filled form is
 * not lost. The backend refuses an account without `accept_terms: true`, so
 * this is the visible half of a rule the server enforces.
 */
const TermsAcceptanceCheckbox: React.FC<TermsAcceptanceCheckboxProps> = ({
  id,
  checked,
  onChange,
}) => {
  const { t } = useTranslation();
  return (
    <div className="flex items-start gap-2 text-sm text-muted-foreground">
      <input
        id={id}
        name="accept_terms"
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        required
        className="mt-0.5 h-4 w-4 shrink-0"
      />
      <label htmlFor={id}>
        {t("legal.acceptPrefix")}{" "}
        <DocumentLink to="/termos" label={t("legal.termsLink")} />{" "}
        {t("legal.acceptAnd")}{" "}
        <DocumentLink to="/privacidade" label={t("legal.privacyLink")} />.
      </label>
    </div>
  );
};

export default TermsAcceptanceCheckbox;
