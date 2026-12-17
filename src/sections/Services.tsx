import { Check, Layers, ServerCog, Smartphone } from "lucide-react";
import { PORTFOLIO_CONFIG } from "../config/portfolio.config";
import { SpotlightCard } from "../components/motion/SpotlightCard";
import { StaggerGroup, StaggerItem } from "../components/motion/StaggerGroup";
import { SectionHeader } from "../components/ui/SectionHeader";

const SERVICE_ICONS = [Layers, Smartphone, ServerCog];

export function Services() {
  const { services, sections } = PORTFOLIO_CONFIG;

  return (
    <section id="services" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={sections.services.eyebrow}
          title={sections.services.title}
          subtitle={sections.services.subtitle}
        />

        <StaggerGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length] ?? Layers;
            return (
              <StaggerItem key={service.id} className="h-full">
                <SpotlightCard className="h-full p-6 sm:p-7">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-slate-50">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-400">
                        {service.description}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-2 border-t border-slate-800/80 pt-4">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs font-medium text-slate-300"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
