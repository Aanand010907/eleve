"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  ExternalLink,
  LogOut,
  RotateCw,
  Trash2,
  Upload,
} from "lucide-react";
import type {
  CmsBusinessSettings,
  CmsState,
  PortfolioCategorySlug,
  ServiceCategorySlug,
} from "@/lib/cms/types";

type AdminTab =
  | "overview"
  | "upload"
  | "portfolio"
  | "services"
  | "offers"
  | "business";

export function AdminDashboardClient({
  initialState,
  ownerEmail,
}: {
  initialState: CmsState;
  ownerEmail: string;
}) {
  const router = useRouter();
  const [cms, setCms] = useState<CmsState>(initialState);
  const [tab, setTab] = useState<AdminTab>("overview");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Photo upload studio state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [rotateDeg, setRotateDeg] = useState(0);
  const [cropAspect, setCropAspect] = useState("4:5");
  const [brightness, setBrightness] = useState(1);
  const [saturation, setSaturation] = useState(1);
  const [uploadCategory, setUploadCategory] =
    useState<PortfolioCategorySlug>("hair");
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadPublish, setUploadPublish] = useState(true);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  // Service form state
  const [svcCat, setSvcCat] = useState<ServiceCategorySlug>("hair");
  const [svcSub, setSvcSub] = useState("Haircuts");
  const [svcName, setSvcName] = useState("");
  const [svcPrice, setSvcPrice] = useState("");
  const [svcDuration, setSvcDuration] = useState("");

  // Offer form state
  const [offerTitle, setOfferTitle] = useState("");
  const [offerDesc, setOfferDesc] = useState("");
  const [offerUntil, setOfferUntil] = useState("");

  // Course form state
  const [courseTitle, setCourseTitle] = useState("");
  const [courseDesc, setCourseDesc] = useState("");
  const [courseDuration, setCourseDuration] = useState("");
  const [courseFee, setCourseFee] = useState("");

  // Testimonial form state
  const [revName, setRevName] = useState("");
  const [revQuote, setRevQuote] = useState("");
  const [revCat, setRevCat] = useState("Hair");

  // Business form state
  const [biz, setBiz] = useState<CmsBusinessSettings>(initialState.business);

  const notify = (msg: string) => {
    setErrorMsg(null);
    setStatusMsg(msg);
  };

  const fail = (msg: string) => {
    setStatusMsg(null);
    setErrorMsg(msg);
  };

  async function mutateCms(action: string, payload: Record<string, unknown>) {
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, payload }),
    });
    const data = (await res.json()) as Record<string, unknown>;
    if (!res.ok) {
      throw new Error(String(data.error || "Request failed"));
    }
    setCms((prev) => ({
      ...prev,
      ...(data.business ? { business: data.business as CmsBusinessSettings } : {}),
      ...(data.services ? { services: data.services as CmsState["services"] } : {}),
      ...(data.portfolio
        ? { portfolio: data.portfolio as CmsState["portfolio"] }
        : {}),
      ...(data.courses ? { courses: data.courses as CmsState["courses"] } : {}),
      ...(data.offers ? { offers: data.offers as CmsState["offers"] } : {}),
      ...(data.testimonials
        ? { testimonials: data.testimonials as CmsState["testimonials"] }
        : {}),
    }));
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setRotateDeg(0);
    setBrightness(1);
    setSaturation(1);
  };

  const handleUploadSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedFile || !uploadTitle.trim()) {
      fail("Select a photograph and enter a title first.");
      return;
    }

    setUploadProgress(25);
    try {
      const form = new FormData();
      form.append("file", selectedFile);
      form.append("rotateDeg", String(rotateDeg));
      form.append("cropAspect", cropAspect);
      form.append("brightness", String(brightness));
      form.append("saturation", String(saturation));

      setUploadProgress(55);
      const upRes = await fetch("/api/admin/upload", {
        method: "POST",
        body: form,
      });
      const upData = (await upRes.json()) as {
        ok?: boolean;
        imageUrl?: string;
        originalMasterPath?: string;
        error?: string;
      };
      if (!upRes.ok || !upData.imageUrl) {
        throw new Error(upData.error || "Upload failed");
      }

      setUploadProgress(85);
      await mutateCms("addPortfolio", {
        category: uploadCategory,
        title: uploadTitle.trim(),
        caption: null,
        imageUrl: upData.imageUrl,
        originalMasterPath: upData.originalMasterPath || null,
        beforeImageUrl: null,
        isPublished: uploadPublish,
      });

      setUploadProgress(100);
      setSelectedFile(null);
      setPreviewUrl(null);
      setUploadTitle("");
      notify("Photograph optimized (EXIF stripped) and saved to portfolio.");
      setTimeout(() => setUploadProgress(null), 1200);
    } catch (err) {
      setUploadProgress(null);
      fail(err instanceof Error ? err.message : "Upload failed.");
    }
  };

  const handleSignOut = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const analyticsCounts = cms.analytics.reduce<Record<string, number>>(
    (acc, ev) => {
      acc[ev.eventType] = (acc[ev.eventType] || 0) + 1;
      return acc;
    },
    {}
  );

  const TABS: { id: AdminTab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "upload", label: "Photo Studio" },
    { id: "portfolio", label: `Portfolio (${cms.portfolio.length})` },
    { id: "services", label: `Services (${cms.services.length})` },
    { id: "offers", label: "Offers & Academy" },
    { id: "business", label: "Reviews & Info" },
  ];

  return (
    <div className="min-h-screen bg-ivory text-midnight">
      {/* Admin Top Bar */}
      <div className="border-b border-midnight/15 bg-midnight text-ivory">
        <div className="editorial-container flex flex-wrap items-center justify-between gap-4 py-4">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-champagne">
              ÉLEVÉ Owner Studio &middot; {ownerEmail}
            </p>
            <h1 className="font-serif text-2xl text-ivory">
              Salon Content Manager
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex h-11 items-center gap-2 border border-ivory/25 px-4 font-sans text-[11px] uppercase tracking-[0.18em] text-ivory hover:border-champagne hover:text-champagne"
            >
              <span>Preview Site</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex h-11 items-center gap-2 border border-champagne/40 px-4 font-sans text-[11px] uppercase tracking-[0.18em] text-champagne hover:bg-champagne hover:text-midnight"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile-Friendly Scrollable Tab Bar */}
      <div className="border-b border-midnight/15 bg-ivory">
        <div className="editorial-container no-scrollbar flex gap-2 overflow-x-auto py-3">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`h-11 shrink-0 border px-4 font-sans text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                tab === t.id
                  ? "border-midnight bg-midnight text-champagne"
                  : "border-midnight/20 bg-transparent text-midnight hover:border-midnight"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="editorial-container py-8 sm:py-10">
        {statusMsg && (
          <div
            role="status"
            className="mb-6 flex items-center gap-2.5 border border-midnight/20 bg-pearl px-4 py-3 font-sans text-xs text-midnight"
          >
            <CheckCircle2 className="h-4 w-4 text-midnight" aria-hidden="true" />
            <span>{statusMsg}</span>
          </div>
        )}
        {errorMsg && (
          <div
            role="alert"
            className="mb-6 border border-red-700/30 bg-red-50 px-4 py-3 font-sans text-xs text-red-900"
          >
            {errorMsg}
          </div>
        )}

        {/* TAB 1: OVERVIEW */}
        {tab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <div className="border border-midnight/15 bg-pearl p-5">
                <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-mocha-ink">
                  Phone CTA Clicks
                </p>
                <p className="mt-2 font-serif text-3xl text-midnight">
                  {analyticsCounts.tel_click || 0}
                </p>
              </div>
              <div className="border border-midnight/15 bg-pearl p-5">
                <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-mocha-ink">
                  Bridal Enquiries
                </p>
                <p className="mt-2 font-serif text-3xl text-midnight">
                  {analyticsCounts.bridal_enquiry || 0}
                </p>
              </div>
              <div className="border border-midnight/15 bg-pearl p-5">
                <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-mocha-ink">
                  Academy Enquiries
                </p>
                <p className="mt-2 font-serif text-3xl text-midnight">
                  {analyticsCounts.academy_enquiry || 0}
                </p>
              </div>
              <div className="border border-midnight/15 bg-pearl p-5">
                <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-mocha-ink">
                  Portfolio Views
                </p>
                <p className="mt-2 font-serif text-3xl text-midnight">
                  {analyticsCounts.portfolio_view || 0}
                </p>
              </div>
            </div>

            <div className="border border-midnight/15 bg-pearl p-6">
              <h2 className="font-serif text-2xl text-midnight">
                Quick Summary
              </h2>
              <p className="mt-2 font-sans text-sm text-midnight/80">
                Active Telephone: <strong>{cms.business.phoneDisplay}</strong> (
                {cms.business.phoneVerified
                  ? "Verified"
                  : "Pending owner confirmation"}
                )
              </p>
              <p className="mt-1 font-sans text-sm text-midnight/80">
                Published Portfolio Photos:{" "}
                {cms.portfolio.filter((p) => p.isPublished).length} /{" "}
                {cms.portfolio.length}
              </p>
              <p className="mt-1 font-sans text-sm text-midnight/80">
                Published Services:{" "}
                {cms.services.filter((s) => s.isPublished).length} /{" "}
                {cms.services.length}
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: PHOTO STUDIO (IPHONE UPLOAD + CROP/ROTATE/LIGHTING) */}
        {tab === "upload" && (
          <form
            onSubmit={handleUploadSubmit}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <div className="space-y-5 border border-midnight/15 bg-pearl p-6 lg:col-span-6">
              <h2 className="font-serif text-2xl text-midnight">
                Upload Salon Photograph
              </h2>
              <p className="font-sans text-xs text-mocha-ink">
                Originals are preserved privately; public WebP derivatives strip
                location/EXIF metadata automatically.
              </p>

              <label className="flex min-h-14 cursor-pointer items-center justify-center gap-2 border border-dashed border-midnight/40 bg-ivory px-4 py-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-midnight">
                <Upload className="h-4 w-4" aria-hidden="true" />
                <span>
                  {selectedFile ? selectedFile.name : "Choose Photo from Phone"}
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>

              <div>
                <label className="block font-sans text-[11px] uppercase tracking-[0.18em] text-mocha-ink">
                  Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Soft Bridal Updo"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-[11px] uppercase tracking-[0.18em] text-mocha-ink">
                    Category
                  </label>
                  <select
                    value={uploadCategory}
                    onChange={(e) =>
                      setUploadCategory(e.target.value as PortfolioCategorySlug)
                    }
                    className="mt-1.5 h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
                  >
                    <option value="hair">Hair</option>
                    <option value="skin">Skin</option>
                    <option value="makeup">Makeup</option>
                    <option value="bridal">Bridal</option>
                    <option value="nails">Nails</option>
                    <option value="academy">Academy</option>
                  </select>
                </div>

                <div>
                  <label className="block font-sans text-[11px] uppercase tracking-[0.18em] text-mocha-ink">
                    Crop Aspect
                  </label>
                  <select
                    value={cropAspect}
                    onChange={(e) => setCropAspect(e.target.value)}
                    className="mt-1.5 h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
                  >
                    <option value="4:5">4:5 Editorial Portrait</option>
                    <option value="1:1">1:1 Square</option>
                    <option value="16:10">16:10 Landscape</option>
                    <option value="original">Original</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-[11px] uppercase tracking-[0.18em] text-mocha-ink">
                    Brightness ({brightness.toFixed(2)})
                  </label>
                  <input
                    type="range"
                    min={0.85}
                    max={1.15}
                    step={0.01}
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className="mt-2 w-full"
                  />
                </div>
                <div>
                  <label className="block font-sans text-[11px] uppercase tracking-[0.18em] text-mocha-ink">
                    Warmth / Saturation ({saturation.toFixed(2)})
                  </label>
                  <input
                    type="range"
                    min={0.85}
                    max={1.15}
                    step={0.01}
                    value={saturation}
                    onChange={(e) => setSaturation(Number(e.target.value))}
                    className="mt-2 w-full"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setRotateDeg((d) => (d + 90) % 360)}
                  className="inline-flex h-11 items-center gap-2 border border-midnight/25 px-4 font-sans text-xs uppercase tracking-[0.18em]"
                >
                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Rotate 90&deg; ({rotateDeg}&deg;)</span>
                </button>

                <label className="inline-flex items-center gap-2 font-sans text-xs">
                  <input
                    type="checkbox"
                    checked={uploadPublish}
                    onChange={(e) => setUploadPublish(e.target.checked)}
                    className="h-4 w-4"
                  />
                  <span>Publish immediately</span>
                </label>
              </div>

              {uploadProgress !== null && (
                <div className="w-full bg-midnight/10">
                  <div
                    className="h-2 bg-champagne transition-all"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              )}

              <button
                type="submit"
                className="h-12 w-full border border-midnight bg-midnight font-sans text-xs font-medium uppercase tracking-[0.2em] text-ivory hover:bg-midnight/90"
              >
                Optimize &amp; Save Photograph
              </button>
            </div>

            <div className="border border-midnight/15 bg-pearl p-6 lg:col-span-6">
              <p className="mb-3 font-sans text-[11px] uppercase tracking-[0.2em] text-mocha-ink">
                Live Preview
              </p>
              <div className="flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-midnight/5">
                {previewUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={previewUrl}
                    alt="Upload preview"
                    className="max-h-full max-w-full object-contain transition-transform"
                    style={{
                      transform: `rotate(${rotateDeg}deg)`,
                      filter: `brightness(${brightness}) saturate(${saturation})`,
                    }}
                  />
                ) : (
                  <p className="font-sans text-xs text-mocha-ink">
                    Select a photograph to preview crop &amp; lighting.
                  </p>
                )}
              </div>
            </div>
          </form>
        )}

        {/* TAB 3: PORTFOLIO MANAGER */}
        {tab === "portfolio" && (
          <div className="space-y-4">
            {cms.portfolio.length === 0 ? (
              <p className="border border-midnight/15 bg-pearl p-6 font-sans text-sm text-mocha-ink">
                No portfolio photographs uploaded yet. Use Photo Studio to add
                genuine salon work.
              </p>
            ) : (
              cms.portfolio.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-4 border border-midnight/15 bg-pearl p-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative h-16 w-14 shrink-0 overflow-hidden bg-ivory">
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-mocha-ink">
                        {item.category}
                      </p>
                      <p className="font-serif text-xl text-midnight">
                        {item.title}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      aria-label="Move up"
                      onClick={() =>
                        void mutateCms("reorderPortfolio", {
                          id: item.id,
                          direction: "up",
                        }).then(() => notify("Order updated."))
                      }
                      className="inline-flex h-10 w-10 items-center justify-center border border-midnight/20"
                    >
                      <ArrowUp className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Move down"
                      onClick={() =>
                        void mutateCms("reorderPortfolio", {
                          id: item.id,
                          direction: "down",
                        }).then(() => notify("Order updated."))
                      }
                      className="inline-flex h-10 w-10 items-center justify-center border border-midnight/20"
                    >
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        void mutateCms("updatePortfolio", {
                          id: item.id,
                          isPublished: !item.isPublished,
                        }).then(() => notify("Visibility updated."))
                      }
                      className={`h-10 border px-3 font-sans text-[10px] uppercase tracking-[0.18em] ${
                        item.isPublished
                          ? "border-midnight bg-midnight text-champagne"
                          : "border-midnight/25 text-midnight"
                      }`}
                    >
                      {item.isPublished ? "Published" : "Draft"}
                    </button>
                    <button
                      type="button"
                      aria-label="Delete photograph"
                      onClick={() =>
                        void mutateCms("deletePortfolio", { id: item.id }).then(
                          () => notify("Photograph removed.")
                        )
                      }
                      className="inline-flex h-10 w-10 items-center justify-center border border-red-700/30 text-red-800"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 4: SERVICES & OPTIONAL PRICES */}
        {tab === "services" && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!svcName.trim()) return;
                void mutateCms("upsertService", {
                  category: svcCat,
                  subcategory: svcSub.trim() || "General",
                  name: svcName.trim(),
                  description: null,
                  priceDisplay: svcPrice.trim() || null,
                  durationDisplay: svcDuration.trim() || null,
                  sortOrder: cms.services.length,
                  isPublished: true,
                })
                  .then(() => {
                    setSvcName("");
                    setSvcPrice("");
                    setSvcDuration("");
                    notify("Service saved and published.");
                  })
                  .catch((err) => fail(String(err)));
              }}
              className="space-y-4 border border-midnight/15 bg-pearl p-6 lg:col-span-5"
            >
              <h2 className="font-serif text-2xl text-midnight">Add Service</h2>
              <select
                value={svcCat}
                onChange={(e) =>
                  setSvcCat(e.target.value as ServiceCategorySlug)
                }
                className="h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
              >
                <option value="hair">Hair</option>
                <option value="skin">Skin</option>
                <option value="makeup">Makeup</option>
                <option value="nails">Nails</option>
                <option value="bridal">Bridal</option>
              </select>
              <input
                type="text"
                placeholder="Subcategory (e.g. Haircuts)"
                value={svcSub}
                onChange={(e) => setSvcSub(e.target.value)}
                className="h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
              />
              <input
                type="text"
                required
                placeholder="Service Name"
                value={svcName}
                onChange={(e) => setSvcName(e.target.value)}
                className="h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Optional Price (e.g. ₹1,200)"
                  value={svcPrice}
                  onChange={(e) => setSvcPrice(e.target.value)}
                  className="h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
                />
                <input
                  type="text"
                  placeholder="Duration (e.g. 45 min)"
                  value={svcDuration}
                  onChange={(e) => setSvcDuration(e.target.value)}
                  className="h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
                />
              </div>
              <button
                type="submit"
                className="h-12 w-full border border-midnight bg-midnight font-sans text-xs font-medium uppercase tracking-[0.2em] text-ivory"
              >
                Save Service
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {cms.services.map((svc) => (
                <div
                  key={svc.id}
                  className="flex items-center justify-between gap-4 border border-midnight/15 bg-pearl p-4"
                >
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-mocha-ink">
                      {svc.category} &middot; {svc.subcategory}
                    </p>
                    <p className="font-serif text-xl text-midnight">
                      {svc.name}
                    </p>
                    {svc.priceDisplay && (
                      <p className="font-sans text-xs text-midnight/75">
                        {svc.priceDisplay}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        void mutateCms("upsertService", {
                          ...svc,
                          isPublished: !svc.isPublished,
                        }).then(() => notify("Service updated."))
                      }
                      className={`h-10 border px-3 font-sans text-[10px] uppercase tracking-[0.18em] ${
                        svc.isPublished
                          ? "border-midnight bg-midnight text-champagne"
                          : "border-midnight/25 text-midnight"
                      }`}
                    >
                      {svc.isPublished ? "Published" : "Draft"}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        void mutateCms("deleteService", { id: svc.id }).then(
                          () => notify("Service deleted.")
                        )
                      }
                      className="inline-flex h-10 w-10 items-center justify-center border border-red-700/30 text-red-800"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: OFFERS & ACADEMY COURSES */}
        {tab === "offers" && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="space-y-5 border border-midnight/15 bg-pearl p-6">
              <h2 className="font-serif text-2xl text-midnight">
                Publish Offer
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!offerTitle.trim()) return;
                  void mutateCms("upsertOffer", {
                    title: offerTitle.trim(),
                    description: offerDesc.trim(),
                    category: "Seasonal Privilege",
                    validFrom: null,
                    validUntil: offerUntil || null,
                    isPublished: true,
                  }).then(() => {
                    setOfferTitle("");
                    setOfferDesc("");
                    setOfferUntil("");
                    notify("Offer published.");
                  });
                }}
                className="space-y-3"
              >
                <input
                  type="text"
                  required
                  placeholder="Offer Title"
                  value={offerTitle}
                  onChange={(e) => setOfferTitle(e.target.value)}
                  className="h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
                />
                <textarea
                  required
                  placeholder="Description"
                  value={offerDesc}
                  onChange={(e) => setOfferDesc(e.target.value)}
                  className="min-h-24 w-full border border-midnight/25 bg-ivory p-3 font-sans text-sm"
                />
                <input
                  type="date"
                  value={offerUntil}
                  onChange={(e) => setOfferUntil(e.target.value)}
                  className="h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
                />
                <button
                  type="submit"
                  className="h-11 w-full border border-midnight bg-midnight font-sans text-xs uppercase tracking-[0.2em] text-ivory"
                >
                  Save Offer
                </button>
              </form>

              <div className="space-y-2 pt-2">
                {cms.offers.map((o) => (
                  <div
                    key={o.id}
                    className="flex items-center justify-between border border-midnight/15 p-3"
                  >
                    <span className="font-serif text-lg">{o.title}</span>
                    <button
                      type="button"
                      onClick={() =>
                        void mutateCms("deleteOffer", { id: o.id }).then(() =>
                          notify("Offer deleted.")
                        )
                      }
                      className="text-xs text-red-800 underline"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5 border border-midnight/15 bg-pearl p-6">
              <h2 className="font-serif text-2xl text-midnight">
                Academy Courses
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!courseTitle.trim()) return;
                  void mutateCms("upsertCourse", {
                    title: courseTitle.trim(),
                    description: courseDesc.trim(),
                    duration: courseDuration.trim() || null,
                    feeDisplay: courseFee.trim() || null,
                    sortOrder: cms.courses.length,
                    isPublished: true,
                  }).then(() => {
                    setCourseTitle("");
                    setCourseDesc("");
                    setCourseDuration("");
                    setCourseFee("");
                    notify("Academy course published.");
                  });
                }}
                className="space-y-3"
              >
                <input
                  type="text"
                  required
                  placeholder="Course Title"
                  value={courseTitle}
                  onChange={(e) => setCourseTitle(e.target.value)}
                  className="h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
                />
                <textarea
                  required
                  placeholder="Course Description"
                  value={courseDesc}
                  onChange={(e) => setCourseDesc(e.target.value)}
                  className="min-h-24 w-full border border-midnight/25 bg-ivory p-3 font-sans text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Duration"
                    value={courseDuration}
                    onChange={(e) => setCourseDuration(e.target.value)}
                    className="h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Fee (optional)"
                    value={courseFee}
                    onChange={(e) => setCourseFee(e.target.value)}
                    className="h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="h-11 w-full border border-midnight bg-midnight font-sans text-xs uppercase tracking-[0.2em] text-ivory"
                >
                  Save Course
                </button>
              </form>

              <div className="space-y-2 pt-2">
                {cms.courses.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between border border-midnight/15 p-3"
                  >
                    <span className="font-serif text-lg">{c.title}</span>
                    <button
                      type="button"
                      onClick={() =>
                        void mutateCms("deleteCourse", { id: c.id }).then(() =>
                          notify("Course deleted.")
                        )
                      }
                      className="text-xs text-red-800 underline"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: REVIEWS & BUSINESS DETAILS */}
        {tab === "business" && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void mutateCms("updateBusiness", { ...biz }).then(() =>
                  notify("Business details updated.")
                );
              }}
              className="space-y-4 border border-midnight/15 bg-pearl p-6 lg:col-span-7"
            >
              <h2 className="font-serif text-2xl text-midnight">
                Salon Contact &amp; Details
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-sans text-[11px] uppercase tracking-[0.18em] text-mocha-ink">
                    Phone Display
                  </label>
                  <input
                    type="text"
                    value={biz.phoneDisplay}
                    onChange={(e) =>
                      setBiz({ ...biz, phoneDisplay: e.target.value })
                    }
                    className="mt-1 h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
                  />
                </div>
                <div>
                  <label className="block font-sans text-[11px] uppercase tracking-[0.18em] text-mocha-ink">
                    Phone E.164 (tel: URI)
                  </label>
                  <input
                    type="text"
                    value={biz.phoneE164}
                    onChange={(e) =>
                      setBiz({ ...biz, phoneE164: e.target.value })
                    }
                    className="mt-1 h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
                  />
                </div>
              </div>

              <input
                type="text"
                placeholder="WhatsApp Number (optional, e.g. +918490818143)"
                value={biz.whatsappE164 || ""}
                onChange={(e) =>
                  setBiz({ ...biz, whatsappE164: e.target.value || null })
                }
                className="h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
              />
              <input
                type="text"
                placeholder="Verified Street Address in Bhuj (optional)"
                value={biz.streetAddress || ""}
                onChange={(e) =>
                  setBiz({ ...biz, streetAddress: e.target.value || null })
                }
                className="h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
              />
              <input
                type="text"
                placeholder="Opening Hours (optional)"
                value={biz.openingHours || ""}
                onChange={(e) =>
                  setBiz({ ...biz, openingHours: e.target.value || null })
                }
                className="h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
              />
              <input
                type="url"
                placeholder="Google Maps URL (optional)"
                value={biz.googleMapsUrl || ""}
                onChange={(e) =>
                  setBiz({ ...biz, googleMapsUrl: e.target.value || null })
                }
                className="h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
              />
              <input
                type="url"
                placeholder="Google Business Profile Review URL (optional)"
                value={biz.googleReviewUrl || ""}
                onChange={(e) =>
                  setBiz({ ...biz, googleReviewUrl: e.target.value || null })
                }
                className="h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
              />
              <input
                type="url"
                placeholder="Instagram URL (optional)"
                value={biz.instagramUrl || ""}
                onChange={(e) =>
                  setBiz({ ...biz, instagramUrl: e.target.value || null })
                }
                className="h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
              />

              <button
                type="submit"
                className="h-12 w-full border border-midnight bg-midnight font-sans text-xs font-medium uppercase tracking-[0.2em] text-ivory"
              >
                Save Business Details
              </button>
            </form>

            <div className="space-y-5 border border-midnight/15 bg-pearl p-6 lg:col-span-5">
              <h2 className="font-serif text-2xl text-midnight">
                Add Genuine Client Review
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!revName.trim() || !revQuote.trim()) return;
                  void mutateCms("upsertTestimonial", {
                    clientName: revName.trim(),
                    serviceCategory: revCat,
                    quote: revQuote.trim(),
                    rating: 5,
                    source: "Salon Client",
                    isPublished: true,
                  }).then(() => {
                    setRevName("");
                    setRevQuote("");
                    notify("Testimonial published.");
                  });
                }}
                className="space-y-3"
              >
                <input
                  type="text"
                  required
                  placeholder="Client Name"
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                  className="h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
                />
                <input
                  type="text"
                  placeholder="Service Category"
                  value={revCat}
                  onChange={(e) => setRevCat(e.target.value)}
                  className="h-11 w-full border border-midnight/25 bg-ivory px-3 font-sans text-sm"
                />
                <textarea
                  required
                  placeholder="Client quote"
                  value={revQuote}
                  onChange={(e) => setRevQuote(e.target.value)}
                  className="min-h-24 w-full border border-midnight/25 bg-ivory p-3 font-sans text-sm"
                />
                <button
                  type="submit"
                  className="h-11 w-full border border-midnight bg-midnight font-sans text-xs uppercase tracking-[0.2em] text-ivory"
                >
                  Publish Review
                </button>
              </form>

              <div className="space-y-2 pt-2">
                {cms.testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between border border-midnight/15 p-3"
                  >
                    <span className="font-serif text-base">{t.clientName}</span>
                    <button
                      type="button"
                      onClick={() =>
                        void mutateCms("deleteTestimonial", { id: t.id }).then(
                          () => notify("Review deleted.")
                        )
                      }
                      className="text-xs text-red-800 underline"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
