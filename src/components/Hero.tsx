import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import headshot from "../assets/headshot.jpeg";
import { profile } from "../data/portfolio";
import { useLanguage } from "../i18n/LanguageContext";
import { GithubIcon, LinkedinIcon } from "./icons";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="bg-atmosphere relative overflow-hidden pt-16">
      <div className="bg-stars pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-accent-2/10 blur-[110px]" />
      <div className="pointer-events-none absolute right-0 top-0 h-[520px] w-[520px] rounded-full bg-accent/10 blur-[130px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 lg:min-h-[calc(100vh-4rem)] lg:grid-cols-2 lg:gap-8 lg:py-0">
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 font-mono text-xs text-accent-2 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
            {t.hero.badge}
          </motion.p>

          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-4 top-0 -z-10 h-[90px] w-[90px] opacity-80 sm:h-[110px] sm:w-[110px] lg:h-[130px] lg:w-[130px]"
              style={{
                backgroundImage: `url(${headshot})`,
                backgroundSize: "cover",
                backgroundPosition: "center 15%",
                WebkitMaskImage:
                  "radial-gradient(closest-side, black 55%, transparent 90%)",
                maskImage: "radial-gradient(closest-side, black 55%, transparent 90%)",
              }}
            />
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="relative z-10 font-display text-6xl font-bold leading-[0.95] tracking-tighter text-text sm:text-7xl lg:text-8xl"
            >
              Mohamed
              <br />
              Moslem
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 font-mono text-xs font-medium uppercase tracking-[0.25em] text-accent"
          >
            {t.hero.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 max-w-md text-base leading-relaxed text-muted"
          >
            {t.hero.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-text px-6 py-3 text-sm font-semibold text-bg transition-transform hover:scale-[1.03]"
            >
              {t.hero.cta}
              <ArrowRight size={16} />
            </a>

            <div className="flex items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-border bg-surface/40 p-2.5 text-muted backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
              >
                <GithubIcon size={17} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-border bg-surface/40 p-2.5 text-muted backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
              >
                <LinkedinIcon size={17} />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="relative z-10 mx-auto w-full max-w-md lg:mx-0 lg:ml-auto"
        >
          <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-accent/10 blur-3xl" />

          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface/80 shadow-2xl backdrop-blur-sm">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
              <span className="ml-2 font-mono text-xs text-muted">profile.ts</span>
            </div>

            <pre className="overflow-x-auto px-6 py-6 font-mono text-[13px] leading-relaxed sm:text-sm">
              <code>
                <span className="text-accent">const</span>{" "}
                <span className="text-text">engineer</span> <span className="text-muted">=</span>{" "}
                <span className="text-muted">{"{"}</span>
                {"\n"}
                {"  "}
                <span className="text-accent-2">name</span>
                <span className="text-muted">:</span> <span className="text-text">"Mohamed Moslem"</span>
                <span className="text-muted">,</span>
                {"\n"}
                {"  "}
                <span className="text-accent-2">role</span>
                <span className="text-muted">:</span>{" "}
                <span className="text-text">"{t.hero.code.role}"</span>
                <span className="text-muted">,</span>
                {"\n"}
                {"  "}
                <span className="text-accent-2">location</span>
                <span className="text-muted">:</span>{" "}
                <span className="text-text">"{t.hero.code.location}"</span>
                <span className="text-muted">,</span>
                {"\n"}
                {"  "}
                <span className="text-accent-2">currently</span>
                <span className="text-muted">:</span>{" "}
                <span className="text-text">"{t.hero.code.currently}"</span>
                <span className="text-muted">,</span>
                {"\n"}
                {"  "}
                <span className="text-accent-2">stack</span>
                <span className="text-muted">: [</span>
                {"\n"}
                {"    "}
                <span className="text-text">"Java"</span>
                <span className="text-muted">,</span>
                {"\n"}
                {"    "}
                <span className="text-text">"Spring Boot"</span>
                <span className="text-muted">,</span>
                {"\n"}
                {"    "}
                <span className="text-text">"Angular"</span>
                <span className="text-muted">,</span>
                {"\n"}
                {"    "}
                <span className="text-text">"LangGraph"</span>
                <span className="text-muted">,</span>
                {"\n"}
                {"  "}
                <span className="text-muted">],</span>
                {"\n"}
                {"  "}
                <span className="text-accent-2">status</span>
                <span className="text-muted">:</span>{" "}
                <span className="text-text">"{t.hero.code.status}"</span>
                <span className="text-muted">,</span>
                {"\n"}
                <span className="text-muted">{"}"}</span>
                <span className="ml-0.5 inline-block h-[1em] w-[7px] translate-y-[2px] animate-pulse bg-accent align-middle" />
              </code>
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
