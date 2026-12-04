import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getAsset } from "@/config/assets";
import { getCmsState } from "@/lib/cms/store";
import {
  DisplayHeading,
  Eyebrow,
  LeadCopy,
  SectionHeading,
} from "@/components/typography/EditorialText";
import { AppointmentButton } from "@/components/ui/AppointmentButton";

const BRIDAL_PILLARS = [
  {
    index: "01",
    title: "Bridal Makeup Enquiries",
    copy: "Personalised bridal consultations tailored to your skin tone, outfit palette, lighting, and ceremony schedule.",
  },
  {
    index: "02",
    title: "Engagement & Reception",
    copy: "Refined occasion looks crafted for modern elegance, balanced skin luminosity, and camera-ready poise.",
  },
  {
    index: "03",
    title: "Pre-Wedding & Family Services",
    copy: "Coordinated hair, skin, nail, and occasion styling arranged for the bride and close family members.",
  },
] as const;

export async function BridalExperiencePage() {
  const cms = await getCmsState();
  const makeupAsset = getAsset("service-makeup");
  const hairAsset = getAsset("service-hair");
  const bridalServices = cms.services.filter(
    (s) => s.category === "bridal" && s.isPublished
  );
  const bridalPortfolio = cms.portfolio.filter(
    (p) => p.category === "bridal" && p.isPublished
  );
  const telHref = `tel:${cms.business.phoneE164}`;

  return (
    <div className="bg-midnight text-ivory">
      <section className="border-b border-champagne/15 py-12 md:py-20">
        <div className="editorial-container">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-mocha transition-colors duration-200 hover:text-champagne"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 md:mt-12 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-6">
              <Eyebrow className="text-champagne">BRIDAL AT ÉLEVÉ</Eyebrow>
              <DisplayHeading className="mt-4 text-ivory">
                Bridal Artistry
              </DisplayHeading>
              <LeadCopy className="mt-5 max-w-xl text-ivory/90">
                Quietly luxurious bridal and engagement beauty in{" "}
                {cms.business.locationShort}, guided by over seven years of
                professional artistry.
              </LeadCopy>

              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
                <AppointmentButton
                  label="Book a bridal consultation"
                  variant="champagne"
                  showIcon
                  telHref={telHref}
                  trackingEvent="bridal_enquiry"
                />
                <Link
                  href="/our-work?category=bridal"
                  className="inline-flex items-center justify-center gap-2 border border-ivory/35 px-6 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:border-champagne hover:text-champagne"
                >
                  <span>Bridal Portfolio</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 md:col-span-6">
              <div className="editorial-frame aspect-[4/5] w-full bg-[#1a1816]">
                <Image
                  src={makeupAsset.src}
                  alt={makeupAsset.alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 48vw, 25vw"
                  className="object-cover"
                  style={{ objectPosition: makeupAsset.objectPosition }}
                />
              </div>
              <div className="editorial-frame mt-8 aspect-[4/5] w-full bg-[#1a1816]">
                <Image
                  src={hairAsset.src}
                  alt={hairAsset.alt}
                  fill
                  sizes="(max-width: 768px) 48vw, 25vw"
                  className="object-cover"
                  style={{ objectPosition: hairAsset.objectPosition }}
                />
              </div>
            </div>
          </div>
          <p className="mt-4 text-right font-sans text-[10px] uppercase tracking-[0.18em] text-mocha/80">
            Illustrative bridal inspiration photography
          </p>
        </div>
      </section>

      <section className="editorial-section bg-ivory text-midnight">
        <div className="editorial-container">
          <div className="mb-12 border-b border-midnight/15 pb-6">
            <Eyebrow className="text-mocha-ink">PRIVATE CONSULTATIONS</Eyebrow>
            <SectionHeading className="mt-3 text-midnight">
              Bespoke wedding beauty, arranged personally.
            </SectionHeading>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {BRIDAL_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="border-t border-midnight/20 pt-6"
              >
                <span className="font-sans text-xs font-medium tracking-[0.2em] text-mocha-ink">
                  {pillar.index}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-normal text-midnight">
                  {pillar.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-midnight/80">
                  {pillar.copy}
                </p>
              </div>
            ))}
          </div>

          {bridalServices.length > 0 && (
            <div className="mt-14 border-t border-midnight/15 pt-10">
              <Eyebrow className="text-mocha-ink">
                CONFIRMED BRIDAL SERVICES
              </Eyebrow>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                {bridalServices.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-baseline justify-between gap-4 border-b border-midnight/10 pb-4"
                  >
                    <div>
                      <p className="font-serif text-xl text-midnight">
                        {item.name}
                      </p>
                      {item.description && (
                        <p className="mt-1 font-sans text-xs text-midnight/75">
                          {item.description}
                        </p>
                      )}
                    </div>
                    {item.priceDisplay && (
                      <p className="shrink-0 font-serif text-lg text-midnight">
                        {item.priceDisplay}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {bridalPortfolio.length > 0 && (
            <div className="mt-14 border-t border-midnight/15 pt-10">
              <div className="flex items-baseline justify-between">
                <Eyebrow className="text-mocha-ink">
                  GENUINE BRIDAL WORK
                </Eyebrow>
                <Link
                  href="/our-work?category=bridal"
                  className="font-sans text-xs uppercase tracking-[0.18em] text-midnight underline underline-offset-4"
                >
                  Open full gallery
                </Link>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-3">
                {bridalPortfolio.slice(0, 3).map((item) => (
                  <div key={item.id}>
                    <div className="editorial-frame aspect-[4/5] w-full bg-[#e6ded0]">
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 48vw, 30vw"
                        className="object-cover"
                      />
                    </div>
                    <p className="mt-2 font-serif text-lg text-midnight">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
