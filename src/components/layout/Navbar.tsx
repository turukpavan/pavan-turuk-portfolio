import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Terminal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { PORTFOLIO_CONFIG } from "../../config/portfolio.config";
import { useScrollSpy } from "../../hooks/useScrollSpy";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { navigation, profile } = PORTFOLIO_CONFIG;

  const sectionIds = useMemo(
    () => navigation.links.map((link) => link.id),
    [navigation.links]
  );
  const activeId = useScrollSpy(sectionIds);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-[#090D16]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 transition-colors group-hover:border-cyan-400/60">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-mono">
            {navigation.brandLogoText}
            <span className="text-cyan-400">{navigation.brandAccentSuffix}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {navigation.links.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive ? "text-slate-50" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-slate-700/70 bg-slate-800/70"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {profile.availability.isAvailable && (
            <span
              title={profile.availability.statusText}
              className="flex h-2.5 w-2.5 items-center justify-center"
            >
              <span className="absolute h-2.5 w-2.5 animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>
          )}
          <a
            href={navigation.ctaHref}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-md shadow-cyan-500/20 transition-all hover:brightness-110"
          >
            <span>{navigation.ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={
            mobileOpen
              ? navigation.mobileMenuCloseLabel
              : navigation.mobileMenuOpenLabel
          }
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 p-2 text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-white md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-slate-800/70 bg-[#090D16]/95 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navigation.links.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    activeId === link.id
                      ? "bg-slate-800/80 text-cyan-300"
                      : "text-slate-300 hover:bg-slate-900 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={navigation.ctaHref}
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2.5 text-sm font-semibold text-slate-950"
              >
                <span>{navigation.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
