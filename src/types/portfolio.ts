export type SkillLevel = "Core" | "Proficient" | "Familiar";

export interface CtaLink {
  label: string;
  href: string;
}

export interface SocialLink {
  name: string;
  url: string;
  handle: string;
}

export interface HighlightMetric {
  label: string;
  value: string;
}

export interface MetaConfig {
  siteTitle: string;
  siteDescription: string;
  resumeUrl: string;
  resumeFileName: string;
}

export interface AvailabilityConfig {
  isAvailable: boolean;
  statusText: string;
  unavailableText: string;
}

export interface HeroConfig {
  greeting: string;
  headline: string;
  subheadline: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
  resumeCtaLabel: string;
  terminalWindowTitle: string;
  terminalCommand: string;
  terminalKeys: {
    name: string;
    role: string;
    stack: string;
    rto: string;
    status: string;
    openToWork: string;
    booked: string;
  };
}

export interface AboutConfig {
  heading: string;
  paragraphs: string[];
  highlights: HighlightMetric[];
}

export interface ContactConfig {
  email: string;
  phone: string;
  whatsappNumber: string;
  socials: SocialLink[];
}

export interface ProfileConfig {
  name: string;
  shortName: string;
  role: string;
  experienceBadge: string;
  location: string;
  timezone: string;
  availability: AvailabilityConfig;
  hero: HeroConfig;
  about: AboutConfig;
  contact: ContactConfig;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface SkillItem {
  name: string;
  level: SkillLevel;
  years: string;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export interface ProjectLinks {
  liveUrl: string;
  githubUrl: string;
  isPrivateCaseStudy: boolean;
}

export interface ProjectCaseStudy {
  problem: string;
  architecture: string;
  keyDecisions: string[];
  metrics: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  featured: boolean;
  badge: string;
  shortDescription: string;
  techStack: string[];
  links: ProjectLinks;
  caseStudy: ProjectCaseStudy;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  current: boolean;
  bullets: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface NavigationConfig {
  brandLogoText: string;
  brandAccentSuffix: string;
  links: NavLinkItem[];
  ctaLabel: string;
  ctaHref: string;
  mobileMenuOpenLabel: string;
  mobileMenuCloseLabel: string;
}

export interface SectionHeaderCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export interface SectionsConfig {
  services: SectionHeaderCopy;
  projects: SectionHeaderCopy & {
    allFilterLabel: string;
    featuredFilterLabel: string;
  };
  skills: SectionHeaderCopy;
  experience: SectionHeaderCopy & {
    educationHeading: string;
  };
  contact: SectionHeaderCopy;
}

export interface UiLabelsConfig {
  projects: {
    featuredBadge: string;
    privateBadge: string;
    caseStudyButton: string;
    liveDemoButton: string;
    githubButton: string;
    moreTechSuffix: string;
    emptyStateText: string;
    modal: {
      closeAriaLabel: string;
      problemHeading: string;
      architectureHeading: string;
      decisionsHeading: string;
      metricsHeading: string;
      stackHeading: string;
      privateNotice: string;
    };
  };
  skills: {
    countSuffix: string;
    totalLabel: string;
    allTagsHeading: string;
  };
  experience: {
    currentBadge: string;
  };
  contact: {
    directHeading: string;
    copyEmailLabel: string;
    copiedEmailToast: string;
    copiedEmailButton: string;
    sendEmailLabel: string;
    callLabel: string;
    whatsappLabel: string;
    whatsappDefaultMessage: string;
    locationLabel: string;
    timezoneLabel: string;
    socialsHeading: string;
    briefHeading: string;
    briefDescription: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      projectTypeLabel: string;
      projectTypes: string[];
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      submittedToast: string;
    };
  };
  footer: {
    builtWithText: string;
    copyrightPrefix: string;
    rightsReservedText: string;
    backToTopLabel: string;
  };
}

export interface PortfolioConfig {
  meta: MetaConfig;
  navigation: NavigationConfig;
  sections: SectionsConfig;
  ui: UiLabelsConfig;
  profile: ProfileConfig;
  services: ServiceItem[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
}
