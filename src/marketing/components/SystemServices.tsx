import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { SystemService } from "../../config/content";
import { findWork, workPath } from "../../config/work";

const LABELS = {
  en: {
    eyebrow: "Ready-built systems",
    title: "Or start from a system that already runs.",
    forYouIf: "For you if",
    deliverables: "What you get",
    caseStudy: (system: string) => `See how ${system} works`,
  },
  ar: {
    eyebrow: "أنظمة جاهزة",
    title: "أو ابدأ من نظام يعمل بالفعل.",
    forYouIf: "مناسبة لك إن كنت",
    deliverables: "ما الذي تحصل عليه",
    caseStudy: (system: string) => `شاهد كيف يعمل ${system}`,
  },
};

type Props = {
  intro: string;
  services: SystemService[];
  rtl?: boolean;
};

/**
 * Two of my published systems offered as an installation for one business.
 * Each card carries the system's real screenshot and links to its case study,
 * so the claims on the card can be checked against the page and the code.
 */
export const SystemServices = ({ intro, services, rtl = false }: Props) => {
  const locale = rtl ? "ar" : "en";
  const t = LABELS[locale];
  const Arrow = rtl ? ArrowLeft : ArrowRight;
  const body = rtl ? "leading-[1.95]" : "leading-relaxed";
  const item = rtl ? "leading-[1.9]" : "leading-snug";

  return (
    <div className="mt-16" id="ready-built">
      <div className="max-w-prose" data-reveal>
        <p className="eyebrow">{t.eyebrow}</p>
        <h3 className={`h-section mt-3 !text-[1.5rem] md:!text-[1.875rem] ${rtl ? "leading-[1.4]" : ""}`}>{t.title}</h3>
        <p className={`mt-4 text-[15px] text-muted ${body}`}>{intro}</p>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {services.map((service, index) => {
          const cover = findWork(service.slug)?.images[0];
          return (
            <article
              key={service.id}
              id={service.id}
              className="card flex flex-col overflow-hidden"
              data-reveal
              style={{ "--reveal-delay": `${index * 0.05}s` } as React.CSSProperties}
            >
              {cover && (
                // Kept out of the tab order (the button below is the keyboard
                // route), but named by the screenshot's caption so crawlers and
                // screen readers get real anchor text for the case study.
                <a
                  href={workPath(service.slug, locale)}
                  className="block aspect-[16/9] overflow-hidden border-b border-border bg-[var(--background)]"
                  tabIndex={-1}
                >
                  <img
                    src={cover.file}
                    alt={cover[locale]}
                    width={cover.width}
                    height={cover.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </a>
              )}
              <div className="flex flex-1 flex-col p-7 md:p-8">
                <h4 className={`h-section !text-[1.375rem] ${rtl ? "leading-[1.4]" : ""}`}>{service.name}</h4>
                <p className="mt-1.5 text-[13px] font-medium text-[var(--primary-strong)]">
                  <bdi>{service.system}</bdi>
                </p>
                <p className={`mt-4 text-[15px] text-ink ${body}`}>{service.body}</p>

                <div className="mt-7 grid gap-7 border-t border-border pt-6 sm:grid-cols-2">
                  <div>
                    <h5 className="eyebrow">{t.forYouIf}</h5>
                    <ul className="mt-4 space-y-2.5">
                      {service.forYouIf.map((line) => (
                        <li key={line} className={`text-[14px] text-muted ${item}`}>
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="eyebrow">{t.deliverables}</h5>
                    <ul className="mt-4 space-y-2.5">
                      {service.deliverables.map((line) => (
                        <li key={line} className={`flex items-start gap-2 text-[14px] text-ink ${item}`}>
                          <Check
                            size={15}
                            className={`${rtl ? "mt-[6px]" : "mt-[3px]"} shrink-0 text-[var(--success)]`}
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {service.note && <p className={`mt-6 text-[13.5px] text-muted ${item}`}>{service.note}</p>}

                <div className="mt-auto pt-7">
                  <a href={workPath(service.slug, locale)} className="btn btn-secondary">
                    {t.caseStudy(service.system)}
                    <Arrow size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
