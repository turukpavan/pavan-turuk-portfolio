import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, Calendar, GraduationCap, MapPin } from "lucide-react";
import { useRef } from "react";
import { PORTFOLIO_CONFIG } from "../config/portfolio.config";
import { Reveal } from "../components/motion/Reveal";
import { Badge } from "../components/ui/Badge";
import { SectionHeader } from "../components/ui/SectionHeader";

export function Experience() {
  const { experience, education, sections, ui } = PORTFOLIO_CONFIG;
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="border-t border-slate-800/60 bg-[#0B101B]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={sections.experience.eyebrow}
          title={sections.experience.title}
          subtitle={sections.experience.subtitle}
        />

        <div ref={timelineRef} className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[9px] top-2 w-[2px] bg-slate-800 sm:left-[15px]"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute bottom-2 left-[9px] top-2 w-[2px] origin-top bg-gradient-to-b from-cyan-400 via-sky-400 to-indigo-500 sm:left-[15px]"
          />

          <div className="space-y-8">
            {experience.map((job, index) => (
              <Reveal key={job.id} delay={index * 0.06} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-6 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 sm:-left-10 ${
                    job.current
                      ? "border-cyan-400 bg-[#090D16] shadow-[0_0_12px_rgba(6,182,212,0.55)]"
                      : "border-slate-600 bg-[#090D16]"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      job.current ? "bg-cyan-400" : "bg-slate-500"
                    }`}
                  />
                </span>

                <div className="glass-card rounded-2xl p-6 transition-colors hover:border-cyan-500/35 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg font-bold text-slate-50 sm:text-xl">
                          {job.role}
                        </h3>
                        {job.current && (
                          <Badge variant="emerald">{ui.experience.currentBadge}</Badge>
                        )}
                      </div>
                      <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-cyan-300">
                        <Briefcase className="h-4 w-4 shrink-0" />
                        <span>{job.company}</span>
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-1 font-mono text-xs text-slate-400 sm:items-end">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                        {job.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {job.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-800 bg-[#090D16]/80 px-2.5 py-1 font-mono text-xs text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1} className="mt-16">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="h-5 w-5 text-cyan-400" />
            <h3 className="text-xl font-bold text-slate-100">
              {sections.experience.educationHeading}
            </h3>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="glass-card flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-indigo-500/40"
              >
                <div>
                  <h4 className="text-base font-bold text-slate-50">{edu.degree}</h4>
                  <p className="mt-1.5 text-sm text-slate-400">{edu.institution}</p>
                </div>
                <p className="mt-4 font-mono text-xs text-cyan-300">{edu.period}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
