import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getAsset } from "@/config/assets";
import { getCmsState } from "@/lib/cms/store";
import {
  DisplayHeading,
  Eyebrow,
  LeadCopy,
} from "@/components/typography/EditorialText";
import { AppointmentButton } from "@/components/ui/AppointmentButton";

const CAMPAIGN_EDITS = [
  {
    number: "01",
    title: "Signature Luminosity",
    category: "Skin & Complexion",
    href: "/skin",
    assetId: "service-skin" as const,
  },
  {
    number: "02",
    title: "Sculpted Movement",
    category: "Hair Artistry",
    href: "/hair",
    assetId: "service-hair" as const,
  },
  {
    number: "03",
    title: "Festive & Occasion Poise",
    category: "Makeup Edit",
    href: "/makeup",
    assetId: "service-makeup" as const,
  },
  {
    number: "04",
    title: "Quiet Detail",
    category: "Manicure Studio",
    href: "/nails",
    assetId: "service-nails" as const,
  },
] as const;

export async function CollectionsExperiencePage() {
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

          <div className="mt-8 max-w-3xl">
            <Eyebrow className="text-champagne">CURATED LOOKBOOK</Eyebrow>
            <DisplayHeading className="mt-4 text-ivory">
              Collections
            </DisplayHeading>
            <LeadCopy className="mt-5 text-ivory/85">
              Illustrative editorial inspiration curated around ÉLEVÉ&apos;s
              signature aesthetic. Authentic client transformations are
              maintained separately in{" "}
              <Link
                href="/our-work"
                className="text-champagne underline underline-offset-4"
              >
                Our Work
              </Link>
              .
            </LeadCopy>
          </div>
        </div>
      </section>

      <section className="editorial-section bg-ivory text-midnight">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
            {CAMPAIGN_EDITS.map((edit, idx) => {
              const asset = getAsset(edit.assetId);
              return (
                <Link
                  key={edit.number}
                  href={edit.href}
                  className={`editorial-service-card group block ${
                    idx % 2 === 1 ? "md:mt-14" : ""
                  }`}
                >
                  <div className="editorial-frame aspect-[4/5] w-full bg-[#e6ded0]">
                    <Image
                      src={asset.src}
                      alt={asset.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className="object-cover"
                      style={{ objectPosition: asset.objectPosition }}
                    />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between border-b border-midnight/20 pb-3">
                    <div>
                      <span className="font-sans text-[11px] uppercase tracking-[0.22em] text-mocha-ink">
                        {edit.number} &middot; {edit.category}
                      </span>
                      <h2 className="mt-1 font-serif text-2xl text-midnight sm:text-3xl">
                        {edit.title}
                      </h2>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-midnight/70"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-midnight/15 pt-8 sm:flex-row sm:items-center">
            <p className="font-sans text-xs uppercase tracking-[0.18em] text-mocha-ink">
              Editorial campaign imagery is illustrative inspiration
            </p>
            <AppointmentButton
              label="Book an appointment"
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
