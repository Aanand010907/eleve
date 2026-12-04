import Link from "next/link";
import {
  ArrowLeft,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { getCmsState } from "@/lib/cms/store";
import {
  DisplayHeading,
  Eyebrow,
  LeadCopy,
} from "@/components/typography/EditorialText";
import { AppointmentButton } from "@/components/ui/AppointmentButton";

export async function ContactExperiencePage() {
  const cms = await getCmsState();
  const b = cms.business;
  const telHref = `tel:${b.phoneE164}`;
  const whatsappHref = b.whatsappE164
    ? `https://wa.me/${b.whatsappE164.replace(/[^\d]/g, "")}`
    : null;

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
            <Eyebrow className="text-champagne">VISIT &amp; APPOINTMENTS</Eyebrow>
            <DisplayHeading className="mt-4 text-ivory">Contact</DisplayHeading>
            <LeadCopy className="mt-5 text-ivory/85">
              Appointments at {b.brandName} are arranged personally by telephone
              and in-salon visits in {b.locationFull}.
            </LeadCopy>
          </div>
        </div>
      </section>

      <section className="editorial-section bg-ivory text-midnight">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="space-y-8 md:col-span-6">
              <div className="border-t border-midnight/20 pt-6">
                <p className="flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-mocha-ink">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Telephone &amp; Appointments</span>
                </p>
                <a
                  href={telHref}
                  className="mt-3 block font-serif text-3xl text-midnight hover:opacity-75"
                >
                  {b.phoneDisplay}
                </a>
                {!b.phoneVerified && (
                  <p className="mt-1.5 font-sans text-xs text-mocha-ink">
                    Configured number pending final owner confirmation.
                  </p>
                )}
                <div className="mt-6 flex flex-wrap gap-3">
                  <AppointmentButton
                    label="Call to book"
                    variant="outline-light"
                    showIcon
                    telHref={telHref}
                  />
                  {whatsappHref && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-midnight/35 px-6 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-midnight hover:border-midnight hover:bg-midnight hover:text-ivory"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="border-t border-midnight/20 pt-6">
                <p className="flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-mocha-ink">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Location</span>
                </p>
                <p className="mt-3 font-serif text-2xl text-midnight">
                  {b.streetAddress || `${b.brandName} · ${b.locationFull}`}
                </p>
                {b.googleMapsUrl && (
                  <a
                    href={b.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block font-sans text-xs font-medium uppercase tracking-[0.2em] text-midnight underline underline-offset-4"
                  >
                    Open Google Maps Directions
                  </a>
                )}
              </div>
            </div>

            <div className="space-y-8 md:col-span-6">
              <div className="border-t border-midnight/20 pt-6">
                <p className="flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-mocha-ink">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Opening Hours</span>
                </p>
                <p className="mt-3 font-serif text-2xl text-midnight">
                  {b.openingHours || "Confirmed by telephone enquiry"}
                </p>
              </div>

              {b.instagramUrl && (
                <div className="border-t border-midnight/20 pt-6">
                  <p className="flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-mocha-ink">
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Instagram</span>
                  </p>
                  <a
                    href={b.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block font-serif text-2xl text-midnight underline underline-offset-4"
                  >
                    Follow {b.brandName}
                  </a>
                </div>
              )}

              <div className="border-t border-midnight/20 pt-6">
                <Eyebrow className="text-mocha-ink">ACADEMY ENQUIRIES</Eyebrow>
                <p className="mt-3 font-sans text-sm leading-relaxed text-midnight/80">
                  For course schedules and admissions at ÉLEVÉ Academy, call{" "}
                  <a href={telHref} className="underline underline-offset-4">
                    {b.phoneDisplay}
                  </a>{" "}
                  or visit{" "}
                  <Link
                    href="/academy"
                    className="underline underline-offset-4"
                  >
                    ÉLEVÉ Academy
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
