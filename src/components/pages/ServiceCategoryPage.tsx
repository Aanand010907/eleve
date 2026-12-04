import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getAsset, type AssetId } from "@/config/assets";
import { getCmsState } from "@/lib/cms/store";
import type { ServiceCategorySlug } from "@/lib/cms/types";
import {
  DisplayHeading,
  Eyebrow,
  LeadCopy,
  SectionHeading,
} from "@/components/typography/EditorialText";
import { AppointmentButton } from "@/components/ui/AppointmentButton";

interface ServiceCategoryPageConfig {
  slug: ServiceCategorySlug;
  eyebrow: string;
  title: string;
  headline: string;
  intro: string;
  assetId: AssetId;
  subcategories: readonly {
    readonly title: string;
    readonly note: string;
  }[];
  ctaLabel: string;
  disclaimer?: string;
}

export async function ServiceCategoryPage({
  config,
}: {
  config: ServiceCategoryPageConfig;
}) {
  const cms = await getCmsState();
  const asset = getAsset(config.assetId);
  const publishedServices = cms.services.filter(
    (s) => s.category === config.slug && s.isPublished
  );
  const genuineWorkCount = cms.portfolio.filter(
    (p) => p.category === config.slug && p.isPublished
  ).length;
  const telHref = `tel:${cms.business.phoneE164}`;

  return (
    <div className="bg-midnight text-ivory">
      {/* Editorial Hero Split */}
      <section className="border-b border-champagne/15 py-12 md:py-20">
        <div className="editorial-container">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-mocha transition-colors duration-200 hover:text-champagne"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 md:mt-12 md:grid-cols-12 md:gap-12 lg:gap-16">
            <div className="md:col-span-7">
              <Eyebrow className="text-champagne">{config.eyebrow}</Eyebrow>
              <DisplayHeading className="mt-4 text-ivory">
                {config.title}
              </DisplayHeading>
              <p className="mt-4 font-serif text-2xl font-normal text-ivory/90 sm:text-3xl">
                {config.headline}
              </p>
              <LeadCopy className="mt-5 max-w-xl text-mocha">
                {config.intro}
              </LeadCopy>

              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
                <AppointmentButton
                  label={config.ctaLabel}
                  variant="champagne"
                  showIcon
                  telHref={telHref}
                  trackingEvent="service_view"
                />
                <Link
                  href={`/our-work?category=${config.slug}`}
                  className="inline-flex items-center justify-center gap-2 border border-ivory/35 px-6 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:border-champagne hover:text-champagne"
                >
                  <span>
                    {genuineWorkCount > 0
                      ? `View ${config.title} Work (${genuineWorkCount})`
                      : "View Salon Portfolio"}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="editorial-frame aspect-[4/5] w-full bg-[#1a1816]">
                <Image
                  src={asset.src}
                  alt={asset.alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                  style={{ objectPosition: asset.objectPosition }}
                />
              </div>
              <p className="mt-2.5 font-sans text-[10px] uppercase tracking-[0.18em] text-mocha/80">
                Illustrative campaign photography
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Disciplines & Confirmed Services */}
      <section className="editorial-section bg-ivory text-midnight">
        <div className="editorial-container">
          <div className="mb-10 border-b border-midnight/15 pb-6 md:mb-14">
            <Eyebrow className="text-mocha-ink">DISCIPLINES AT ÉLEVÉ</Eyebrow>
            <SectionHeading className="mt-3 text-midnight">
              Curated {config.title.toLowerCase()} categories.
            </SectionHeading>
            {config.disclaimer && (
              <p className="mt-3 max-w-2xl font-sans text-sm text-midnight/80">
                {config.disclaimer}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-10">
            {config.subcategories.map((sub, idx) => {
              const items = publishedServices.filter(
                (s) => s.subcategory.toLowerCase() === sub.title.toLowerCase()
              );

              return (
                <div
                  key={sub.title}
                  className="border-t border-midnight/20 pt-6"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-2xl font-normal text-midnight sm:text-3xl">
                      {sub.title}
                    </h3>
                    <span className="font-sans text-[11px] tracking-[0.2em] text-mocha-ink">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-midnight/80">
                    {sub.note}
                  </p>

                  {items.length > 0 ? (
                    <ul className="mt-5 divide-y divide-midnight/10 border-t border-midnight/10">
                      {items.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-baseline justify-between gap-4 py-3"
                        >
                          <div>
                            <p className="font-sans text-sm font-medium text-midnight">
                              {item.name}
                            </p>
                            {item.description && (
                              <p className="mt-0.5 font-sans text-xs text-midnight/75">
                                {item.description}
                              </p>
                            )}
                          </div>
                          <div className="shrink-0 text-right">
                            {item.priceDisplay && (
                              <p className="font-serif text-lg text-midnight">
                                {item.priceDisplay}
                              </p>
                            )}
                            {item.durationDisplay && (
                              <p className="font-sans text-[11px] text-mocha-ink">
                                {item.durationDisplay}
                              </p>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 font-sans text-xs uppercase tracking-[0.16em] text-mocha-ink">
                      Consultations &amp; personalised menu available by phone
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-midnight/15 pt-8 sm:flex-row sm:items-center">
            <div>
              <p className="font-serif text-xl text-midnight">
                Speak directly with our salon desk in{" "}
                {cms.business.locationShort}.
              </p>
              <p className="mt-1 font-sans text-xs tracking-[0.16em] text-mocha-ink">
                {cms.business.phoneDisplay}
              </p>
            </div>
            <AppointmentButton
              label={config.ctaLabel}
              variant="outline-light"
              showIcon
              telHref={telHref}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
