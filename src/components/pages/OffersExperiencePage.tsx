import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getCmsState } from "@/lib/cms/store";
import {
  DisplayHeading,
  Eyebrow,
  LeadCopy,
  SectionHeading,
} from "@/components/typography/EditorialText";
import { AppointmentButton } from "@/components/ui/AppointmentButton";

function isOfferExpired(validUntil: string | null): boolean {
  if (!validUntil) return false;
  const end = new Date(validUntil);
  if (Number.isNaN(end.getTime())) return false;
  end.setHours(23, 59, 59, 999);
  return end.getTime() < Date.now();
}

export async function OffersExperiencePage() {
  const cms = await getCmsState();
  const published = cms.offers.filter((o) => o.isPublished);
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
            <Eyebrow className="text-champagne">SEASONAL PRIVILEGES</Eyebrow>
            <DisplayHeading className="mt-4 text-ivory">Offers</DisplayHeading>
            <LeadCopy className="mt-5 text-ivory/85">
              Verified seasonal invitations, festive privileges, and curated
              service packages at ÉLEVÉ, {cms.business.locationShort}.
            </LeadCopy>
          </div>
        </div>
      </section>

      <section className="editorial-section bg-ivory text-midnight">
        <div className="editorial-container">
          {published.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {published.map((offer) => {
                const expired = isOfferExpired(offer.validUntil);
                return (
                  <article
                    key={offer.id}
                    className={`border-t pt-6 ${
                      expired
                        ? "border-midnight/15 opacity-70"
                        : "border-midnight/25"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-mocha-ink">
                        {offer.category || "Salon Privilege"}
                      </span>
                      <span
                        className={`border px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-[0.18em] ${
                          expired
                            ? "border-midnight/20 text-mocha-ink"
                            : "border-midnight bg-midnight text-champagne"
                        }`}
                      >
                        {expired ? "Expired" : "Active"}
                      </span>
                    </div>

                    <h2 className="mt-3 font-serif text-2xl text-midnight sm:text-3xl">
                      {offer.title}
                    </h2>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-midnight/80">
                      {offer.description}
                    </p>
                    {(offer.validFrom || offer.validUntil) && (
                      <p className="mt-4 font-sans text-xs uppercase tracking-[0.16em] text-mocha-ink">
                        {offer.validFrom ? `From ${offer.validFrom}` : ""}
                        {offer.validFrom && offer.validUntil ? " · " : ""}
                        {offer.validUntil ? `Until ${offer.validUntil}` : ""}
                      </p>
                    )}

                    {!expired && (
                      <div className="mt-6">
                        <AppointmentButton
                          label="Enquire by phone"
                          variant="outline-light"
                          showIcon
                          telHref={telHref}
                        />
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="border-t border-midnight/15 pt-8">
              <SectionHeading className="text-midnight">
                No verified seasonal offers are currently published.
              </SectionHeading>
              <p className="mt-4 max-w-2xl font-sans text-sm leading-relaxed text-midnight/80">
                Call our reception desk at {cms.business.phoneDisplay} to
                enquire about current in-salon availability and personalised
                appointments in {cms.business.locationShort}.
              </p>
              <div className="mt-7">
                <AppointmentButton
                  label="Call salon desk"
                  variant="outline-light"
                  showIcon
                  telHref={telHref}
                />
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
