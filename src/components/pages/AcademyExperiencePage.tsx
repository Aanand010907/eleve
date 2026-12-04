import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { getAsset } from "@/config/assets";
import { getCmsState } from "@/lib/cms/store";
import {
  DisplayHeading,
  Eyebrow,
  LeadCopy,
  SectionHeading,
} from "@/components/typography/EditorialText";
import { AppointmentButton } from "@/components/ui/AppointmentButton";
import { ArtDirectedImage } from "@/components/ui/ArtDirectedImage";

export async function AcademyExperiencePage() {
  const cms = await getCmsState();
  const academyDesktop = getAsset("academy-campaign");
  const academyMobile = getAsset("academy-campaign-mobile");
  const publishedCourses = cms.courses.filter((c) => c.isPublished);
  const studentWork = cms.portfolio.filter(
    (p) => p.category === "academy" && p.isPublished
  );
  const telHref = `tel:${cms.business.phoneE164}`;
  const whatsappHref = cms.business.whatsappE164
    ? `https://wa.me/${cms.business.whatsappE164.replace(/[^\d]/g, "")}`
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

          <div className="mt-8 grid grid-cols-1 items-center gap-10 md:mt-12 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-6">
              <Eyebrow className="text-champagne">
                LEARN &middot; CREATE &middot; ELEVATE
              </Eyebrow>
              <DisplayHeading className="mt-4 text-ivory">
                ÉLEVÉ Academy
              </DisplayHeading>
              <LeadCopy className="mt-5 max-w-xl text-ivory/90">
                Explore the art and profession of beauty in{" "}
                {cms.business.locationShort}, guided by over seven years of
                practical industry expertise.
              </LeadCopy>

              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
                <AppointmentButton
                  label="Enquire by phone"
                  variant="champagne"
                  showIcon
                  telHref={telHref}
                  trackingEvent="academy_enquiry"
                />
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-ivory/35 px-6 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:border-champagne hover:text-champagne"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                )}
              </div>
            </div>

            <div className="md:col-span-6">
              <div className="editorial-frame aspect-[4/5] w-full bg-[#1a1816] md:aspect-[4/3]">
                <ArtDirectedImage
                  desktop={academyDesktop}
                  mobile={academyMobile}
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="editorial-section bg-ivory text-midnight">
        <div className="editorial-container">
          <div className="mb-10 border-b border-midnight/15 pb-6">
            <Eyebrow className="text-mocha-ink">PROGRAMMES &amp; BATCHES</Eyebrow>
            <SectionHeading className="mt-3 text-midnight">
              Course enquiries &amp; admissions.
            </SectionHeading>
          </div>

          {publishedCourses.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {publishedCourses.map((course) => (
                <article
                  key={course.id}
                  className="border-t border-midnight/20 pt-6"
                >
                  <h3 className="font-serif text-2xl text-midnight sm:text-3xl">
                    {course.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-midnight/80">
                    {course.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-6 font-sans text-xs uppercase tracking-[0.16em] text-mocha-ink">
                    {course.duration && <span>Duration: {course.duration}</span>}
                    {course.feeDisplay && <span>Fee: {course.feeDisplay}</span>}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="border-t border-midnight/15 pt-8">
              <p className="max-w-2xl font-serif text-2xl leading-relaxed text-midnight">
                Upcoming academy schedules, curriculum details, and batch
                availability are shared directly by our academy desk.
              </p>
              <p className="mt-3 font-sans text-sm text-midnight/80">
                Call {cms.business.phoneDisplay} to speak with the academy
                team in {cms.business.locationShort}.
              </p>
            </div>
          )}

          {studentWork.length > 0 && (
            <div className="mt-14 border-t border-midnight/15 pt-10">
              <Eyebrow className="text-mocha-ink">
                GENUINE ACADEMY WORK
              </Eyebrow>
              <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-3">
                {studentWork.map((item) => (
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
