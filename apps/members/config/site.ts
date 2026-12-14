import { navItems } from "@ekklesiaio/ui/navigation";

export {
  getVisibleNavItems,
  navItems,
  type Church,
  type ChurchContext,
  type HeroIcon,
  type Ministry,
  type NavChildItem,
  type NavFeatures,
  type NavIconName,
  type NavItem,
  type NavLabelKey,
} from "@ekklesiaio/ui/navigation";

export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "ekklesiaio",
  links: {
    // The landing page redirects this to /en/ or /es/ for the visitor.
    privacy: "https://ekklesiaio.com/privacy",
  },
  navItems,
};
