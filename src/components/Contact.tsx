import { Mail, Phone } from "lucide-react";
import { profile } from "../data/portfolio";
import { useLanguage } from "../i18n/LanguageContext";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Reveal, Section } from "./Section";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <Section id="contact" eyebrow={t.contact.eyebrow} title={t.contact.title} className="bg-surface/30">
      <Reveal className="relative overflow-hidden rounded-2xl border border-border bg-surface p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-[100px]" />

        <div className="relative">
          <p className="max-w-xl text-lg leading-relaxed text-muted">{t.contact.intro}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 rounded-xl border border-border bg-surface-2 p-4 transition-colors hover:border-accent"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Mail size={18} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-muted">{t.contact.emailLabel}</span>
                <span className="block truncate text-sm font-medium text-text">
                  {profile.email}
                </span>
              </span>
            </a>

            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 rounded-xl border border-border bg-surface-2 p-4 transition-colors hover:border-accent"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Phone size={18} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-muted">{t.contact.phoneLabel}</span>
                <span className="block truncate text-sm font-medium text-text">
                  {profile.phone}
                </span>
              </span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-border bg-surface-2 p-4 transition-colors hover:border-accent"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <LinkedinIcon size={18} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-muted">{t.contact.linkedinLabel}</span>
                <span className="block truncate text-sm font-medium text-text">
                  {profile.linkedinHandle}
                </span>
              </span>
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-border bg-surface-2 p-4 transition-colors hover:border-accent"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <GithubIcon size={18} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-muted">{t.contact.githubLabel}</span>
                <span className="block truncate text-sm font-medium text-text">
                  {profile.githubHandle}
                </span>
              </span>
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
