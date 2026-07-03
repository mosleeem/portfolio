import { Briefcase, ExternalLink } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { GithubIcon } from "./icons";
import { Reveal, Section } from "./Section";

export default function Experience() {
  const { t } = useLanguage();

  return (
    <Section id="experience" eyebrow={t.experience.eyebrow} title={t.experience.title}>
      <div className="relative">
        <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border sm:left-[23px]" />

        <div className="space-y-10">
          {t.experience.items.map((exp, i) => (
            <Reveal key={`${exp.company}-${exp.period}`} delay={i * 0.05} className="relative pl-14 sm:pl-16">
              <span
                className={`absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border sm:h-12 sm:w-12 ${
                  exp.current
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border bg-surface text-muted"
                }`}
              >
                <Briefcase size={16} />
              </span>

              <div className="rounded-xl border border-border bg-surface p-5 sm:p-6">
                <div className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="font-display text-lg font-semibold text-text">{exp.role}</h3>
                  {exp.current && (
                    <span className="rounded-full bg-accent-2/10 px-2.5 py-0.5 font-mono text-[11px] text-accent-2">
                      {t.experience.currentBadge}
                    </span>
                  )}
                </div>
                <p className="text-sm font-medium text-accent">{exp.company}</p>
                <p className="mt-0.5 font-mono text-xs text-muted">
                  {exp.period} · {exp.location}
                </p>

                <ul className="mt-4 space-y-2">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex gap-2 text-sm leading-relaxed text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {exp.links && (exp.links.demo || exp.links.github) && (
                  <div className="mt-5 flex flex-wrap gap-3 border-t border-border pt-4">
                    {exp.links.demo && (
                      <a
                        href={exp.links.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-2"
                      >
                        <ExternalLink size={14} />
                        {t.experience.viewDemo}
                      </a>
                    )}
                    {exp.links.github && (
                      <a
                        href={exp.links.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-2"
                      >
                        <GithubIcon size={14} />
                        {t.experience.viewCode}
                      </a>
                    )}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
