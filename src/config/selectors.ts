import { PORTFOLIO_CONFIG } from "./portfolio.config";
import type {
  ExperienceItem,
  ProjectItem,
  SkillCategory,
  SkillItem,
} from "../types/portfolio";

export function getFeaturedProjects(): ProjectItem[] {
  return PORTFOLIO_CONFIG.projects.filter((project) => project.featured);
}

export function getProjectCategories(): string[] {
  const uniqueCategories = Array.from(
    new Set(PORTFOLIO_CONFIG.projects.map((project) => project.category))
  );
  return [PORTFOLIO_CONFIG.sections.projects.allFilterLabel, ...uniqueCategories];
}

export function getProjectsByCategory(category: string): ProjectItem[] {
  if (category === PORTFOLIO_CONFIG.sections.projects.allFilterLabel) {
    return PORTFOLIO_CONFIG.projects;
  }
  return PORTFOLIO_CONFIG.projects.filter((project) => project.category === category);
}

export function getSkillCategories(): string[] {
  return PORTFOLIO_CONFIG.skills.map((group) => group.category);
}

export function getSkillsByCategory(category: string): SkillItem[] {
  const matched: SkillCategory | undefined = PORTFOLIO_CONFIG.skills.find(
    (group) => group.category === category
  );
  return matched ? matched.items : [];
}

export function getTotalSkillCount(): number {
  return PORTFOLIO_CONFIG.skills.reduce((sum, group) => sum + group.items.length, 0);
}

export function getAllUniqueTechTags(): string[] {
  const tags = new Set<string>();

  for (const group of PORTFOLIO_CONFIG.skills) {
    for (const item of group.items) {
      tags.add(item.name);
    }
  }
  for (const project of PORTFOLIO_CONFIG.projects) {
    for (const tech of project.techStack) {
      tags.add(tech);
    }
  }
  for (const role of PORTFOLIO_CONFIG.experience) {
    for (const tag of role.tags) {
      tags.add(tag);
    }
  }

  return Array.from(tags);
}

export function getCurrentRole(): ExperienceItem | undefined {
  return PORTFOLIO_CONFIG.experience.find((item) => item.current);
}

export function getAvailabilityLabel(): string {
  const { isAvailable, statusText, unavailableText } = PORTFOLIO_CONFIG.profile.availability;
  return isAvailable ? statusText : unavailableText;
}

export function getWhatsAppHref(customMessage?: string): string {
  const number = PORTFOLIO_CONFIG.profile.contact.whatsappNumber.replace(/\D/g, "");
  const message = encodeURIComponent(
    customMessage ?? PORTFOLIO_CONFIG.ui.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${number}?text=${message}`;
}
