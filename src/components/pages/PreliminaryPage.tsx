import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BUSINESS_CONFIG, getSalonTelHref } from "@/config/business";
import type { PreliminaryPageContent } from "@/config/services";
import {
  DisplayHeading,
  Eyebrow,
  LeadCopy,
} from "@/components/typography/EditorialText";
import { AppointmentButton } from "@/components/ui/AppointmentButton";

interface PreliminaryPageProps {
  content: PreliminaryPageContent;
}

export function PreliminaryPage({ content }: PreliminaryPageProps) {
  return (
    <div className="bg-midnight text-ivory">
      <section className="editorial-section border-b border-champagne/15">
        <div className="editorial-container">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-mocha transition-colors duration-200 hover:text-champagne"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-10 max-w-3xl">
            <Eyebrow className="text-champagne">{content.eyebrow}</Eyebrow>
            <DisplayHeading className="mt-4 text-ivory">
              {content.title}
            </DisplayHeading>
            <LeadCopy className="mt-6 text-ivory/85">
              {content.description}
            </LeadCopy>
          </div>
        </div>
      </section>

      <section className="editorial-section bg-ivory text-midnight">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <Eyebrow className="text-mocha-ink">
                {BUSINESS_CONFIG.brandName} &middot; {BUSINESS_CONFIG.locationShort}
              </Eyebrow>
              <p className="mt-4 font-serif text-2xl font-normal leading-[1.4] text-midnight sm:text-3xl">
                {content.note}
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 border-t border-midnight/20 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <AppointmentButton
                label={content.ctaLabel}
                variant="outline-light"
                showIcon
              />
              <a
                href={getSalonTelHref()}
                className="font-sans text-xs tracking-[0.2em] text-midnight/85 transition-colors duration-200 hover:text-midnight"
              >
                {BUSINESS_CONFIG.phone.display}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
