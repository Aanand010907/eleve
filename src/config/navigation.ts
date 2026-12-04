export interface NavigationDestination {
  readonly label: string;
  readonly href: string;
  readonly index: string;
  readonly group: "primary" | "editorial";
}

export const NAVIGATION_DESTINATIONS: readonly NavigationDestination[] = [
  { label: "Home", href: "/", index: "01", group: "primary" },
  { label: "Hair", href: "/hair", index: "02", group: "primary" },
  { label: "Skin", href: "/skin", index: "03", group: "primary" },
  { label: "Makeup", href: "/makeup", index: "04", group: "primary" },
  { label: "Nails", href: "/nails", index: "05", group: "primary" },
  { label: "Bridal", href: "/bridal", index: "06", group: "primary" },
  { label: "Collections", href: "/collections", index: "07", group: "editorial" },
  { label: "Academy", href: "/academy", index: "08", group: "editorial" },
  { label: "Our Work", href: "/our-work", index: "09", group: "editorial" },
  { label: "About Us", href: "/about", index: "10", group: "editorial" },
  { label: "Reviews", href: "/reviews", index: "11", group: "editorial" },
  { label: "Offers", href: "/offers", index: "12", group: "editorial" },
  { label: "Contact", href: "/contact", index: "13", group: "editorial" },
] as const;
