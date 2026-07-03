import { FolderGit2 } from "lucide-react";
import { profile } from "../data/portfolio";
import { useLanguage } from "../i18n/LanguageContext";
import { Reveal, Section } from "./Section";

export default function Projects() {
  const { t } = useLanguage();

  return (
    <Section id="projects" eyebrow={t.projects.eyebrow} title={t.projects.title} className="bg-surface/30">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {t.projects.items.map((p, i) => (
          <Reveal
            key={p.name}
            delay={i * 0.06}
            className="group flex flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/50"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface-2 text-accent">
              <FolderGit2 size={20} />
            </div>

            <h3 className="font-display text-base font-semibold text-text">{p.name}</h3>
            <p className="mt-1 font-mono text-xs text-muted">{p.period}</p>

            <ul className="mt-4 flex-1 space-y-2">
              {p.description.map((d) => (
                <li key={d} className="flex gap-2 text-sm leading-relaxed text-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                  {d}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {p.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-accent-2"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2} className="mt-10 text-center">
        <p className="text-sm text-muted">
          {t.projects.moreOnGithub}{" "}
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-accent underline underline-offset-4 hover:text-accent-2"
          >
            GitHub
          </a>
        </p>
      </Reveal>
    </Section>
  );
}
