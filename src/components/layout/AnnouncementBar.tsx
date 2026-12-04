import { BUSINESS_CONFIG } from "@/config/business";

export function AnnouncementBar() {
  return (
    <div className="bg-midnight text-champagne border-b border-champagne/15">
      <div className="editorial-container flex min-h-9 items-center justify-center py-2 text-center">
        <p className="font-sans text-[10px] font-medium uppercase tracking-[0.26em] sm:text-[11px]">
          {BUSINESS_CONFIG.announcementText}
        </p>
      </div>
    </div>
  );
}
