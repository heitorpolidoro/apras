import type React from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import privacyPolicy from "../content/politica-de-privacidade.md?raw";
import termsOfUse from "../content/termos-de-uso.md?raw";
import { renderMarkdown } from "../markdown";

interface LegalPageProps {
  source: string;
  titleKey: string;
}

/** Links to both documents, for the footer of public pages. */
export const LegalLinks: React.FC<{ className?: string }> = ({ className }) => {
  const { t } = useTranslation();
  return (
    <p
      className={className ?? "mt-6 text-center text-xs text-muted-foreground"}
    >
      <Link to="/privacidade" className="hover:underline">
        {t("legal.privacyLink")}
      </Link>
      {" · "}
      <Link to="/termos" className="hover:underline">
        {t("legal.termsLink")}
      </Link>
    </p>
  );
};

/** The page's top bar: the app name and both documents. */
const LegalHeader: React.FC = () => {
  const { t } = useTranslation();
  return (
    <header className="mb-6 flex items-center justify-between text-sm">
      <Link to="/" className="font-bold text-primary-text">
        {t("common.appName")}
      </Link>
      <LegalLinks className="flex gap-4 text-muted-foreground" />
    </header>
  );
};

/** The document itself, rendered from its Markdown source. */
const LegalArticle: React.FC<{ source: string }> = ({ source }) => (
  <article className="rounded-xl border bg-card p-6 text-sm text-foreground shadow-sm sm:p-10">
    {renderMarkdown(source)}
  </article>
);

/**
 * A public, chrome-less page that renders one legal document.
 *
 * The documents are written in Portuguese only: they are Brazilian legal
 * texts (LGPD), and a translation would be a second text with its own legal
 * meaning. Only the page furniture goes through i18n.
 */
const LegalPage: React.FC<LegalPageProps> = ({ source, titleKey }) => {
  const { t } = useTranslation();

  useEffect(() => {
    const previous = document.title;
    document.title = `${t(titleKey)} · ${t("common.appName")}`;
    return () => {
      document.title = previous;
    };
  }, [t, titleKey]);

  return (
    <div className="min-h-screen bg-muted/30 px-4 py-8">
      <div className="mx-auto w-full max-w-3xl">
        <LegalHeader />
        <LegalArticle source={source} />
      </div>
    </div>
  );
};

export const PrivacyPolicyPage: React.FC = () => (
  <LegalPage source={privacyPolicy} titleKey="legal.privacyTitle" />
);

export const TermsOfUsePage: React.FC = () => (
  <LegalPage source={termsOfUse} titleKey="legal.termsTitle" />
);
