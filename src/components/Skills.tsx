import { useLanguage } from "../i18n/LanguageContext";
import { Reveal, Section } from "./Section";

export default function Skills() {
  const { t } = useLanguage();

  return (
    <Section id="skills" eyebrow={t.skills.eyebrow} title={t.skills.title} className="bg-surface/30">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {t.skills.groups.map((group, i) => (
          <Reveal
            key={group.label}
            delay={i * 0.05}
            className="rounded-xl border border-border bg-surface p-5"
          >
            <p className="mb-3 font-display text-sm font-semibold text-accent-2">{group.label}</p>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border bg-surface-2 px-3 py-1 text-xs text-text"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2} className="mt-6 rounded-xl border border-border bg-surface p-5">
        <p className="mb-3 font-display text-sm font-semibold text-accent-2">{t.skills.softSkillsLabel}</p>
        <div className="flex flex-wrap gap-2">
          {t.skills.softSkills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-border bg-surface-2 px-3 py-1 text-xs text-text"
            >
              {skill}
            </span>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
