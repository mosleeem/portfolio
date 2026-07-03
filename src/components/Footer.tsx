import { profile } from "../data/portfolio";
import { useLanguage } from "../i18n/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-6 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}. {t.footer.rights}
        </p>
        <p className="font-mono text-xs text-muted/70">{t.footer.builtWith}</p>
      </div>
    </footer>
  );
}
