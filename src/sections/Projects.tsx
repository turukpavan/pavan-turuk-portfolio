import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  FolderGit2,
  Lock,
  Sparkles,
} from "lucide-react";
import { useMemo, useState } from "react";
import { PORTFOLIO_CONFIG } from "../config/portfolio.config";
import { getProjectCategories, getProjectsByCategory } from "../config/selectors";
import type { ProjectItem } from "../types/portfolio";
import { SpotlightCard } from "../components/motion/SpotlightCard";
import { Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { SectionHeader } from "../components/ui/SectionHeader";

export function Projects() {
  const { sections, ui } = PORTFOLIO_CONFIG;
  const categories = useMemo(() => getProjectCategories(), []);
  const [activeCategory, setActiveCategory] = useState<string>(categories[0] ?? "");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(
    () => getProjectsByCategory(activeCategory),
    [activeCategory]
  );

  return (
    <section
      id="projects"
      className="border-t border-slate-800/60 bg-[#0B101B]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={sections.projects.eyebrow}
          title={sections.projects.title}
          subtitle={sections.projects.subtitle}
        />

        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                  isActive ? "text-slate-950" : "text-slate-300 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-tab"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-400"
                  />
                )}
                {!isActive && (
                  <span className="absolute inset-0 -z-10 rounded-xl border border-slate-800 bg-slate-900/70" />
                )}
                {category}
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
            transition={{ duration: 0.25 }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProjects.map((project) => {
              const hasLive = project.links.liveUrl.trim().length > 0;
              const hasGithub = project.links.githubUrl.trim().length > 0;
              const maxTags = 5;
              const visibleTags = project.techStack.slice(0, maxTags);
              const extraCount = project.techStack.length - maxTags;

              return (
                <SpotlightCard
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="flex h-full cursor-pointer flex-col p-6"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="cyan">{project.badge}</Badge>
                        {project.featured ? (
                          <Badge variant="indigo">
                            <Sparkles className="h-3 w-3" />
                            {ui.projects.featuredBadge}
                          </Badge>
                        ) : (
                          project.links.isPrivateCaseStudy && (
                            <Badge variant="slate">
                              <Lock className="h-3 w-3" />
                              {ui.projects.privateBadge}
                            </Badge>
                          )
                        )}
                      </div>

                      <h3 className="mt-4 text-lg font-bold leading-snug text-slate-50 transition-colors group-hover:text-cyan-300">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-slate-400">
                        {project.shortDescription}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.caseStudy.metrics.map((metric) => (
                          <span
                            key={metric}
                            className="inline-flex items-center gap-1 rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300"
                          >
                            <CheckCircle2 className="h-3 w-3" />
                            {metric}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 border-t border-slate-800/80 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {visibleTags.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-800 bg-slate-900/80 px-2 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                        {extraCount > 0 && (
                          <span className="rounded-md border border-slate-800 bg-slate-900/50 px-2 py-1 font-mono text-[11px] text-slate-400">
                            +{extraCount} {ui.projects.moreTechSuffix}
                          </span>
                        )}
                      </div>

                      <div
                        className="mt-5 flex flex-wrap items-center gap-2.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-100 transition-colors hover:bg-cyan-500 hover:text-slate-950"
                        >
                          <Code2 className="h-3.5 w-3.5" />
                          <span>{ui.projects.caseStudyButton}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>

                        {hasLive && (
                          <a
                            href={project.links.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:bg-cyan-500/20"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>{ui.projects.liveDemoButton}</span>
                          </a>
                        )}

                        {hasGithub && (
                          <a
                            href={project.links.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
                          >
                            <FolderGit2 className="h-3.5 w-3.5" />
                            <span>{ui.projects.githubButton}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <p className="mt-8 text-center text-sm text-slate-400">
            {ui.projects.emptyStateText}
          </p>
        )}
      </div>

      <Modal
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        closeAriaLabel={ui.projects.modal.closeAriaLabel}
        subtitle={selectedProject ? `${selectedProject.category} • ${selectedProject.badge}` : undefined}
        title={selectedProject?.title}
      >
        {selectedProject && (
          <div className="space-y-6">
            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                {ui.projects.modal.problemHeading}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {selectedProject.caseStudy.problem}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                {ui.projects.modal.architectureHeading}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {selectedProject.caseStudy.architecture}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                {ui.projects.modal.decisionsHeading}
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedProject.caseStudy.keyDecisions.map((decision, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                {ui.projects.modal.metricsHeading}
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedProject.caseStudy.metrics.map((metric) => (
                  <Badge key={metric} variant="emerald">
                    {metric}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                {ui.projects.modal.stackHeading}
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-700/80 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {selectedProject.links.isPrivateCaseStudy && (
              <div className="flex items-start gap-2.5 rounded-xl border border-slate-700/80 bg-slate-900/70 p-4 text-xs text-slate-400">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <p>{ui.projects.modal.privateNotice}</p>
              </div>
            )}

            {(selectedProject.links.liveUrl.trim().length > 0 ||
              selectedProject.links.githubUrl.trim().length > 0) && (
              <div className="flex flex-wrap gap-3 border-t border-slate-800 pt-4">
                {selectedProject.links.liveUrl.trim().length > 0 && (
                  <a
                    href={selectedProject.links.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:brightness-110"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>{ui.projects.liveDemoButton}</span>
                  </a>
                )}
                {selectedProject.links.githubUrl.trim().length > 0 && (
                  <a
                    href={selectedProject.links.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
                  >
                    <FolderGit2 className="h-4 w-4" />
                    <span>{ui.projects.githubButton}</span>
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </section>
  );
}
