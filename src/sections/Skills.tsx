import { AnimatePresence, motion } from "framer-motion";
import { Cpu, Layers3 } from "lucide-react";
import { useMemo, useState } from "react";
import { PORTFOLIO_CONFIG } from "../config/portfolio.config";
import {
  getAllUniqueTechTags,
  getSkillCategories,
  getSkillsByCategory,
  getTotalSkillCount,
} from "../config/selectors";
import type { SkillLevel } from "../types/portfolio";
import { Reveal } from "../components/motion/Reveal";
import { Badge, type BadgeVariant } from "../components/ui/Badge";
import { SectionHeader } from "../components/ui/SectionHeader";

const LEVEL_VARIANT: Record<SkillLevel, BadgeVariant> = {
  Core: "cyan",
  Proficient: "indigo",
  Familiar: "slate",
};

export function Skills() {
  const { sections, ui } = PORTFOLIO_CONFIG;
  const categories = useMemo(() => getSkillCategories(), []);
  const [activeCategory, setActiveCategory] = useState<string>(categories[0] ?? "");

  const activeSkills = useMemo(
    () => getSkillsByCategory(activeCategory),
    [activeCategory]
  );
  const totalSkillCount = useMemo(() => getTotalSkillCount(), []);
  const allUniqueTags = useMemo(() => getAllUniqueTechTags(), []);

  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={sections.skills.eyebrow}
            title={sections.skills.title}
            subtitle={sections.skills.subtitle}
          />

          <Reveal className="mb-12 shrink-0">
            <div className="inline-flex items-center gap-3 rounded-2xl border border-slate-800 bg-[#111827]/75 px-4 py-3">
              <Cpu className="h-5 w-5 text-cyan-400" />
              <div>
                <p className="font-mono text-lg font-bold text-slate-50">
                  {totalSkillCount}
                </p>
                <p className="text-xs text-slate-400">{ui.skills.totalLabel}</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            const count = getSkillsByCategory(category).length;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? "text-slate-950" : "text-slate-300 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-category-tab"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-400"
                  />
                )}
                {!isActive && (
                  <span className="absolute inset-0 -z-10 rounded-xl border border-slate-800 bg-slate-900/70" />
                )}
                <span>{category}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                    isActive
                      ? "bg-slate-950/15 text-slate-950"
                      : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {activeSkills.map((skill) => (
              <motion.div
                key={skill.name}
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="glass-card flex items-center justify-between gap-3 rounded-xl p-4 transition-colors hover:border-cyan-500/40"
              >
                <div>
                  <h3 className="text-sm font-semibold text-slate-100 sm:text-base">
                    {skill.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-slate-400">{skill.years}</p>
                </div>
                <Badge variant={LEVEL_VARIANT[skill.level]}>{skill.level}</Badge>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <Reveal delay={0.1} className="mt-12">
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Layers3 className="h-4 w-4 text-cyan-400" />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                  {ui.skills.allTagsHeading}
                </h3>
              </div>
              <span className="font-mono text-xs text-slate-400">
                {allUniqueTags.length} {ui.skills.countSuffix}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {allUniqueTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-slate-800 bg-[#090D16]/80 px-2.5 py-1 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
