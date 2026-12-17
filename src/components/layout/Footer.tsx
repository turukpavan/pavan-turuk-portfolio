import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_CONFIG } from "../../config/portfolio.config";

export function Footer() {
  const { profile, navigation, ui } = PORTFOLIO_CONFIG;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#070A12]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <div className="flex items-center gap-2 font-mono text-base font-bold text-slate-100">
            <span>
              {navigation.brandLogoText}
              <span className="text-cyan-400">{navigation.brandAccentSuffix}</span>
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-normal text-slate-400">{profile.role}</span>
          </div>
          <p className="mt-2 text-xs text-slate-500">{ui.footer.builtWithText}</p>
          <p className="mt-1 text-xs text-slate-500">
            {ui.footer.copyrightPrefix} {currentYear} {profile.name}.{" "}
            {ui.footer.rightsReservedText}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.contact.email}`}
            aria-label={profile.contact.email}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>{profile.contact.email}</span>
          </a>

          {profile.contact.socials.map((social) => {
            const isGithub = social.name.toLowerCase().includes("github");
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
              >
                {isGithub ? (
                  <Github className="h-3.5 w-3.5" />
                ) : (
                  <Linkedin className="h-3.5 w-3.5" />
                )}
                <span>{social.name}</span>
              </a>
            );
          })}

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:border-indigo-500/40 hover:text-slate-100"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>{ui.footer.backToTopLabel}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
