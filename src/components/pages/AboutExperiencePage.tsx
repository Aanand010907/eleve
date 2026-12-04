import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { getCmsState } from "@/lib/cms/store";
import {
  DisplayHeading,
  Eyebrow,
  LeadCopy,
  SectionHeading,
} from "@/components/typography/EditorialText";
import { AppointmentButton } from "@/components/ui/AppointmentButton";

const SALON_VALUES = [
  {
    index: "01",
    title: "7+ Years of Practice",
    copy: "While ÉLEVÉ is Bhuj's newly established salon, every service is anchored in over seven years of hands-on beauty industry experience.",
  },
  {
    index: "02",
    title: "Unhurried Precision",
    copy: "Appointments are structured around personal consultation, clean technique, and calm studio hospitality.",
  },
  {
    index: "03",
    title: "Honest Craft",
    copy: "We believe in authentic results, transparent guidance, and respectful care for hair, skin, and nails.",
  },
] as const;

export async function AboutExperiencePage() {
  const cms = await getCmsState();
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

          <div className="mt-8 grid grid-cols-1 gap-10 md:mt-12 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <Eyebrow className="text-champagne">THE HOUSE OF ÉLEVÉ</Eyebrow>
              <DisplayHeading className="mt-4 text-ivory">
                About Us
              </DisplayHeading>
              <p className="mt-4 font-serif text-2xl italic text-champagne sm:text-3xl">
                {cms.business.tagline}
              </p>
              <LeadCopy className="mt-5 max-w-2xl text-ivory/85">
                {cms.business.founderBio}
              </LeadCopy>
            </div>

            <div className="border-t border-champagne/20 pt-6 md:col-span-5 md:border-l md:border-t-0 md:pl-10 md:pt-0">
              <p className="font-serif text-6xl font-normal leading-none text-champagne">
                {BUSINESS_CONFIG.founderExperienceYears}
              </p>
              <p className="mt-3 font-serif text-xl text-ivory">
                Years of founder expertise.
              </p>
              <p className="mt-2 font-sans text-xs uppercase tracking-[0.2em] text-mocha">
                Newly opened in {cms.business.locationFull}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="editorial-section bg-ivory text-midnight">
        <div className="editorial-container">
          <div className="mb-12 border-b border-midnight/15 pb-6">
            <Eyebrow className="text-mocha-ink">PHILOSOPHY &amp; VALUES</Eyebrow>
            <SectionHeading className="mt-3 text-midnight">
              A new destination built on experience.
            </SectionHeading>
            {cms.business.brandPhilosophy && (
              <p className="mt-4 max-w-2xl font-sans text-sm leading-relaxed text-midnight/80">
                {cms.business.brandPhilosophy}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {SALON_VALUES.map((val) => (
              <div key={val.index} className="border-t border-midnight/20 pt-6">
                <span className="font-sans text-xs font-medium tracking-[0.2em] text-mocha-ink">
                  {val.index}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-normal text-midnight">
                  {val.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-midnight/80">
                  {val.copy}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-midnight/15 pt-8 sm:flex-row sm:items-center">
            <p className="font-serif text-xl text-midnight">
              Visit ÉLEVÉ in {cms.business.locationShort} or call to arrange a
              consultation.
            </p>
            <AppointmentButton
              label="Call ÉLEVÉ"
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
