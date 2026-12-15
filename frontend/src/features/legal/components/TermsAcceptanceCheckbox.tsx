import type React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface TermsAcceptanceCheckboxProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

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
        <Link
          to="/termos"
          target="_blank"
          rel="noreferrer"
          className="text-primary-text font-medium hover:underline"
        >
          {t("legal.termsLink")}
        </Link>{" "}
        {t("legal.acceptAnd")}{" "}
        <Link
          to="/privacidade"
          target="_blank"
          rel="noreferrer"
          className="text-primary-text font-medium hover:underline"
        >
          {t("legal.privacyLink")}
        </Link>
        .
      </label>
    </div>
  );
};

export default TermsAcceptanceCheckbox;
