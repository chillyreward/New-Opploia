export type NavItem = {
  title: string;
  href: string;
  image?: string;
  description?: string;
  children?: NavItem[];
};

export const mainNavigation: NavItem[] = [
  { title: "Home", href: "/" },
  {
    title: "Products",
    href: "/products",
    children: [
      { 
        title: "Kitchen", 
        href: "/products/kitchen",
        image: "https://www.oppoliahome.com/wp-content/uploads/2024/03/Two-Tone-Luxury-Style-Kitchen-Cabinets1-768x470.webp",
        description: "Bespoke culinary spaces blending technology with craftsmanship."
      },
      { 
        title: "Doors & Windows", 
        href: "/products/doors-and-windows",
        image: "https://www.oppoliahome.com/wp-content/uploads/2023/12/Interior-Doors.webp",
        description: "Precision-engineered interior and exterior transitions."
      },
      { 
        title: "Bedroom", 
        href: "/products/bedroom",
        image: "https://www.oppoliahome.com/wp-content/uploads/2023/10/bedroom.jpg", // Kept generic oppolia one if exists, else fallback
        description: "Intelligent storage solutions wrapped in uncompromising elegance."
      },
      { 
        title: "Bathroom", 
        href: "/products/bathroom",
        image: "https://www.oppoliahome.com/wp-content/uploads/2022/11/wall-mounted-bathroom-vanity-with-double-sink-1-410x252.jpg",
        description: "Floating and freestanding vanities for the modern spa."
      },
      { 
        title: "Whole Home Solution", 
        href: "/products/whole-home-solutions",
        image: "https://www.oppoliahome.com/wp-content/uploads/2024/05/alice-whole-house-design.webp",
        description: "Cohesive, integrated design language across every room."
      },
      { 
        title: "Furniture", 
        href: "/products/furniture",
        image: "https://www.oppoliahome.com/wp-content/uploads/2026/04/Modern-living-room-with-wooden-fluted-wall-panels-Congo-project-2.webp",
        description: "Curated freestanding pieces to complement architectural joinery."
      },
    ],
  },
  {
    title: "Showcase",
    href: "/showcase",
    children: [
      { 
        title: "Home Cases", 
        href: "/home-cases",
        image: "https://www.oppoliahome.com/wp-content/uploads/2025/12/home-cases-banner.webp",
        description: "Explore our premium residential projects across Africa."
      },
      { 
        title: "Commercial Projects", 
        href: "/commercial-projects",
        image: "https://www.oppoliahome.com/wp-content/uploads/2025/12/commercial-project-banner.webp",
        description: "Large-scale cabinetry and interior solutions for developers."
      },
    ],
  },
  {
    title: "Company",
    href: "/company",
    children: [
      { title: "About Oppolia", href: "/about" },
      { title: "Oppolia Factory", href: "/factory-tour" },
      { title: "Quality and After-Sales", href: "/quality-after-sales" },
      { title: "Our Team", href: "/team" },
    ],
  },
  {
    title: "Contact",
    href: "/contact",
    children: [
      { title: "Request a Consultation", href: "/contact/request-consultation" },
      { title: "FAQ", href: "/contact/faq" },
    ],
  },
];
