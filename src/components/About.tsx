import { GraduationCap, Languages, MapPin } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { Reveal, Section } from "./Section";

export default function About() {
  const { t } = useLanguage();

  return (
    <Section id="about" eyebrow={t.about.eyebrow} title={t.about.title}>
      <div className="grid gap-12 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <p className="text-lg leading-relaxed text-muted">{t.summary}</p>
        </Reveal>

        <Reveal delay={0.1} className="space-y-5">
          <div className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4">
            <MapPin size={18} className="mt-0.5 shrink-0 text-accent" />
            <div>
              <p className="text-sm font-medium text-text">{t.about.locationLabel}</p>
              <p className="text-sm text-muted">{t.about.locationValue}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4">
            <GraduationCap size={18} className="mt-0.5 shrink-0 text-accent" />
            <div>
              <p className="text-sm font-medium text-text">{t.about.educationLabel}</p>
              <p className="text-sm text-muted">{t.education.items[0].school}</p>
              <p className="text-xs text-muted/70">{t.education.items[0].period}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4">
            <Languages size={18} className="mt-0.5 shrink-0 text-accent" />
            <div>
              <p className="text-sm font-medium text-text">{t.about.languagesLabel}</p>
              <p className="text-sm text-muted">
                {t.spokenLanguages.map((l) => `${l.name} (${l.level})`).join(" · ")}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
