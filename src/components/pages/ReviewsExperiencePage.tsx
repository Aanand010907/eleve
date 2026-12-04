import Link from "next/link";
import QRCode from "qrcode";
import { ArrowLeft, ExternalLink, Star } from "lucide-react";
import { getCmsState } from "@/lib/cms/store";
import {
  DisplayHeading,
  Eyebrow,
  LeadCopy,
  SectionHeading,
} from "@/components/typography/EditorialText";
import { AppointmentButton } from "@/components/ui/AppointmentButton";

/**
 * Generates a genuinely scannable ISO/IEC 18004 QR code SVG encoding
 * the configured Google Business Profile review URL.
 */
async function ReviewQrBadge({ url }: { url: string }) {
  const svgMarkup = await QRCode.toString(url, {
    type: "svg",
    margin: 1,
    width: 126,
    color: {
      dark: "#111110",
      light: "#FFFFFF",
    },
  });

  return (
    <div className="inline-flex flex-col items-center border border-midnight/20 bg-pearl p-4">
      <div
        className="h-[126px] w-[126px]"
        role="img"
        aria-label="Scannable Google Review QR code"
        dangerouslySetInnerHTML={{ __html: svgMarkup }}
      />
      <span className="mt-2 font-sans text-[10px] uppercase tracking-[0.18em] text-mocha-ink">
        Scan for Google Review
      </span>
    </div>
  );
}

export async function ReviewsExperiencePage() {
  const cms = await getCmsState();
  const published = cms.testimonials.filter((t) => t.isPublished);
  const telHref = `tel:${cms.business.phoneE164}`;
  const reviewUrl = cms.business.googleReviewUrl;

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
            <Eyebrow className="text-champagne">CLIENT PERSPECTIVES</Eyebrow>
            <DisplayHeading className="mt-4 text-ivory">Reviews</DisplayHeading>
            <LeadCopy className="mt-5 text-ivory/85">
              ÉLEVÉ publishes only genuine, owner-verified client feedback. We
              never display fabricated ratings, automated scores, or synthetic
              testimonials.
            </LeadCopy>
          </div>
        </div>
      </section>

      <section className="editorial-section bg-ivory text-midnight">
        <div className="editorial-container">
          {published.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {published.map((item) => (
                <article
                  key={item.id}
                  className="border-t border-midnight/20 pt-6"
                >
                  {item.rating && (
                    <div
                      className="mb-3 flex items-center gap-1 text-midnight"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-champagne text-champagne"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  )}
                  <blockquote className="font-serif text-2xl leading-relaxed text-midnight">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <p className="mt-4 font-sans text-xs uppercase tracking-[0.2em] text-mocha-ink">
                    {item.clientName}
                    {item.serviceCategory ? ` · ${item.serviceCategory}` : ""}
                    {` · ${item.source}`}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="border-b border-midnight/15 pb-10">
              <SectionHeading className="text-midnight">
                Authentic reviews will appear here.
              </SectionHeading>
              <p className="mt-4 max-w-2xl font-sans text-sm leading-relaxed text-midnight/80">
                As a newly opened destination in {cms.business.locationShort},
                verified client testimonials and Google Business Profile reviews
                are added here as they are received.
              </p>
            </div>
          )}

          <div className="mt-12 flex flex-col items-start justify-between gap-8 pt-6 md:flex-row md:items-center">
            <div>
              <Eyebrow className="text-mocha-ink">
                SHARE YOUR EXPERIENCE
              </Eyebrow>
              <p className="mt-2 font-serif text-2xl text-midnight">
                Visited ÉLEVÉ recently?
              </p>
              {reviewUrl ? (
                <a
                  href={reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 border border-midnight bg-midnight px-6 py-3 font-sans text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-transparent hover:text-midnight"
                >
                  <span>Leave a Google Review</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <p className="mt-2 font-sans text-xs text-mocha-ink">
                  Google Business Profile review link can be configured in the
                  Owner Studio.
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-6">
              {reviewUrl && <ReviewQrBadge url={reviewUrl} />}
              <AppointmentButton
                label="Book an appointment"
                variant="outline-light"
                showIcon
                telHref={telHref}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
