import {
  Check,
  Clock,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { PORTFOLIO_CONFIG } from "../config/portfolio.config";
import { getWhatsAppHref } from "../config/selectors";
import { MagneticButton } from "../components/motion/MagneticButton";
import { Reveal } from "../components/motion/Reveal";
import { SectionHeader } from "../components/ui/SectionHeader";

interface ContactProps {
  onNotify: (message: string) => void;
}

export function Contact({ onNotify }: ContactProps) {
  const { profile, sections, ui } = PORTFOLIO_CONFIG;
  const { contact } = profile;

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(
    ui.contact.form.projectTypes[0] ?? ""
  );
  const [message, setMessage] = useState("");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      onNotify(ui.contact.copiedEmailToast);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`[${projectType}] Inquiry from ${name || profile.shortName}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nEngagement: ${projectType}\n\n${message}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    onNotify(ui.contact.form.submittedToast);
  }

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={sections.contact.eyebrow}
          title={sections.contact.title}
          subtitle={sections.contact.subtitle}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="glass-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  {ui.contact.directHeading}
                </h3>

                <div className="mt-5 space-y-4">
                  <div className="rounded-xl border border-slate-800 bg-[#090D16]/75 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={`mailto:${contact.email}`}
                        className="flex items-center gap-2.5 text-sm font-medium text-slate-100 hover:text-cyan-300"
                      >
                        <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                        <span className="break-all">{contact.email}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            <span>{ui.contact.copiedEmailButton}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>{ui.contact.copyEmailLabel}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                      className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-[#090D16]/75 p-3.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-cyan-400" />
                      <div>
                        <p className="text-[11px] text-slate-400">
                          {ui.contact.callLabel}
                        </p>
                        <p className="mt-0.5 font-mono">{contact.phone}</p>
                      </div>
                    </a>

                    <a
                      href={getWhatsAppHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-[#090D16]/75 p-3.5 text-xs font-medium text-slate-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
                    >
                      <MessageSquare className="h-4 w-4 shrink-0 text-emerald-400" />
                      <div>
                        <p className="text-[11px] text-slate-400">
                          {ui.contact.whatsappLabel}
                        </p>
                        <p className="mt-0.5 font-mono">+{contact.whatsappNumber}</p>
                      </div>
                    </a>
                  </div>

                  <div className="space-y-2.5 rounded-xl border border-slate-800 bg-[#090D16]/75 p-4 text-xs text-slate-300">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <div>
                        <span className="text-slate-400">
                          {ui.contact.locationLabel}:{" "}
                        </span>
                        <span>{profile.location}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                      <div>
                        <span className="text-slate-400">
                          {ui.contact.timezoneLabel}:{" "}
                        </span>
                        <span>{profile.timezone}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  {ui.contact.socialsHeading}
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {contact.socials.map((social) => {
                    const isGithub = social.name.toLowerCase().includes("github");
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
                      >
                        {isGithub ? (
                          <Github className="h-4 w-4" />
                        ) : (
                          <Linkedin className="h-4 w-4" />
                        )}
                        <span>{social.name}</span>
                        <span className="font-mono text-slate-400">
                          ({social.handle})
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-2xl p-6 sm:p-7"
            >
              <h3 className="text-lg font-bold text-slate-50">
                {ui.contact.briefHeading}
              </h3>
              <p className="mt-1.5 text-sm text-slate-400">
                {ui.contact.briefDescription}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300"
                  >
                    {ui.contact.form.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={ui.contact.form.namePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#090D16] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-cyan-500/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300"
                  >
                    {ui.contact.form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={ui.contact.form.emailPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#090D16] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-cyan-500/60"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-type"
                  className="block text-xs font-medium text-slate-300"
                >
                  {ui.contact.form.projectTypeLabel}
                </label>
                <select
                  id="contact-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#090D16] px-3.5 py-2.5 text-sm text-slate-100 outline-none transition-colors focus:border-cyan-500/60"
                >
                  {ui.contact.form.projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300"
                >
                  {ui.contact.form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={ui.contact.form.messagePlaceholder}
                  className="mt-1.5 w-full resize-none rounded-xl border border-slate-800 bg-[#090D16] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-cyan-500/60"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <MagneticButton
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:brightness-110"
                >
                  <Send className="h-4 w-4" />
                  <span>{ui.contact.form.submitLabel}</span>
                </MagneticButton>

                <a
                  href={`mailto:${contact.email}`}
                  className="text-xs font-medium text-slate-400 underline-offset-4 hover:text-cyan-300 hover:underline"
                >
                  {ui.contact.sendEmailLabel}
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
