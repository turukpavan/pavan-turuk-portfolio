import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { PORTFOLIO_CONFIG } from "../config/portfolio.config";
import { getAvailabilityLabel } from "../config/selectors";
import { MagneticButton } from "../components/motion/MagneticButton";
import { Reveal } from "../components/motion/Reveal";
import { Badge } from "../components/ui/Badge";

export function Hero() {
  const { profile, meta } = PORTFOLIO_CONFIG;
  const { hero, about, availability, contact } = profile;
  const availabilityLabel = getAvailabilityLabel();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/70 bg-grid-pattern pb-20 pt-14 sm:pb-24 sm:pt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-cyan-500/15 via-indigo-500/15 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-3"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  {availability.isAvailable && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  )}
                  <span
                    className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                      availability.isAvailable ? "bg-emerald-400" : "bg-amber-400"
                    }`}
                  />
                </span>
                <span>{availabilityLabel}</span>
              </div>

              <Badge variant="cyan">
                <Sparkles className="h-3 w-3" />
                {profile.experienceBadge}
              </Badge>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mt-6 font-mono text-sm font-semibold tracking-wide text-cyan-400"
            >
              {hero.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-3 text-4xl font-extrabold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]"
            >
              {hero.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
            >
              {hero.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                href={hero.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:brightness-110"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href={hero.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/90 bg-slate-900/80 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
              >
                <span>{hero.secondaryCta.label}</span>
              </MagneticButton>

              <MagneticButton
                href={meta.resumeUrl}
                download={meta.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3.5 text-sm font-medium text-slate-300 transition-colors hover:border-indigo-500/50 hover:text-indigo-300"
              >
                <Download className="h-4 w-4" />
                <span>{hero.resumeCtaLabel}</span>
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                {profile.location}
              </span>
              {contact.socials.map((social) => {
                const isGithub = social.name.toLowerCase().includes("github");
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan-300"
                  >
                    {isGithub ? (
                      <Github className="h-3.5 w-3.5 text-slate-300" />
                    ) : (
                      <Linkedin className="h-3.5 w-3.5 text-slate-300" />
                    )}
                    <span>{social.handle}</span>
                  </a>
                );
              })}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="glass-card overflow-hidden rounded-2xl shadow-2xl shadow-cyan-950/20">
              <div className="flex items-center justify-between border-b border-slate-800/90 bg-slate-900/90 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-xs text-slate-400">
                  {hero.terminalWindowTitle}
                </span>
                <Terminal className="h-3.5 w-3.5 text-cyan-400" />
              </div>

              <div className="p-5 font-mono text-xs leading-relaxed sm:text-[13px]">
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="text-cyan-400">$</span>
                  <span>{hero.terminalCommand}</span>
                </div>

                <div className="mt-4 space-y-2 rounded-xl border border-slate-800/80 bg-[#090D16]/90 p-4">
                  <p className="text-slate-500">{"{"}</p>
                  <p className="pl-4">
                    <span className="text-indigo-300">"{hero.terminalKeys.name}"</span>
                    <span className="text-slate-500">: </span>
                    <span className="text-emerald-300">"{profile.name}"</span>
                    <span className="text-slate-500">,</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-indigo-300">"{hero.terminalKeys.role}"</span>
                    <span className="text-slate-500">: </span>
                    <span className="text-emerald-300">"{profile.role}"</span>
                    <span className="text-slate-500">,</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-indigo-300">"{hero.terminalKeys.stack}"</span>
                    <span className="text-slate-500">: </span>
                    <span className="text-cyan-300">
                      "{about.highlights[1]?.value ?? profile.role}"
                    </span>
                    <span className="text-slate-500">,</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-indigo-300">"{hero.terminalKeys.rto}"</span>
                    <span className="text-slate-500">: </span>
                    <span className="text-amber-300">
                      "{about.highlights[2]?.value ?? profile.experienceBadge}"
                    </span>
                    <span className="text-slate-500">,</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-indigo-300">"{hero.terminalKeys.status}"</span>
                    <span className="text-slate-500">: </span>
                    <span
                      className={
                        availability.isAvailable ? "text-emerald-400" : "text-amber-400"
                      }
                    >
                      "
                      {availability.isAvailable
                        ? hero.terminalKeys.openToWork
                        : hero.terminalKeys.booked}
                      "
                    </span>
                  </p>
                  <p className="text-slate-500">{"}"}</p>
                </div>

                <div className="mt-4 flex items-center justify-between text-[11px] text-slate-400">
                  <span>{profile.timezone}</span>
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {profile.experienceBadge}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <Reveal delay={0.12} className="mt-16">
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h2 className="text-xl font-bold text-slate-50 sm:text-2xl">
                  {about.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                  {about.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
                {about.highlights.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-slate-800/90 bg-[#090D16]/75 p-4"
                  >
                    <p className="text-sm font-bold text-cyan-300 sm:text-base">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
