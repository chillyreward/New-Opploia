export type NavItem = {
  title: string;
  href: string;
  children?: NavItem[];
};

export const mainNavigation: NavItem[] = [
  { title: "Home", href: "/" },
  {
    title: "Products",
    href: "/products",
    children: [
      { title: "Kitchen", href: "/products/kitchen" },
      { title: "Bedroom", href: "/products/bedroom" },
      { title: "Bathroom", href: "/products/bathroom" },
      { title: "Doors and Windows", href: "/products/doors-and-windows" },
      { title: "Whole Home Solutions", href: "/products/whole-home-solutions" },
      { title: "Furniture", href: "/products/furniture" },
    ],
  },
  { title: "Free Catalog", href: "/free-catalog" },
  {
    title: "Showcase",
    href: "/showcase",
    children: [
      { title: "Home Case", href: "/showcase/home-case" },
      { title: "Commercial Projects", href: "/showcase/commercial-projects" },
    ],
  },
  { title: "Dealership", href: "/dealership" },
  {
    title: "Company",
    href: "/company",
    children: [
      { title: "About Oppolia", href: "/company/about-oppolia" },
      { title: "Oppolia Factory", href: "/company/oppolia-factory" },
      { title: "Twelve Vantage Showroom", href: "/company/twelve-vantage-showroom" },
      { title: "Video Library", href: "/company/video-library" },
      { title: "Quality and After Sales", href: "/company/quality-and-after-sales" },
      { title: "Company News", href: "/company/company-news" },
      { title: "Blogs", href: "/company/blogs" },
      { title: "Our Team", href: "/company/our-team" },
    ],
  },
  {
    title: "Contact",
    href: "/contact",
    children: [
      { title: "Business Meeting Reservations", href: "/contact/business-meeting-reservations" },
      { title: "FAQ", href: "/contact/faq" },
    ],
  },
];
