import { GraduationCap } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { Reveal, Section } from "./Section";

export default function Education() {
  const { t } = useLanguage();

  return (
    <Section id="education" eyebrow={t.education.eyebrow} title={t.education.title}>
      <div className="grid gap-6 sm:grid-cols-2">
        {t.education.items.map((ed, i) => (
          <Reveal
            key={ed.school}
            delay={i * 0.08}
            className="rounded-xl border border-border bg-surface p-6"
          >
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface-2 text-accent">
              <GraduationCap size={20} />
            </div>
            <h3 className="font-display text-base font-semibold text-text">{ed.degree}</h3>
            <p className="mt-1 text-sm text-accent">{ed.school}</p>
            <p className="mt-1 font-mono text-xs text-muted">
              {ed.period} · {ed.location}
            </p>
            {ed.detail && <p className="mt-3 text-sm leading-relaxed text-muted">{ed.detail}</p>}
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
