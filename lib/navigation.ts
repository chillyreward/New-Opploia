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
        image: "/images/products/kitchen/modern-kitchen/modern-white-scandinavian-kitchen-design-obk22-l01-1.jpg",
        description: "Bespoke culinary spaces blending technology with craftsmanship."
      },
      { 
        title: "Doors & Windows", 
        href: "/products/doors-windows",
        image: "/images/products/doors-windows/aluminium-doors-windows/Slim-Frame-Aluminum-Sliding-Door-System-1.jpg",
        description: "Precision-engineered interior and exterior transitions."
      },
      { 
        title: "Bedroom & Wardrobes", 
        href: "/products/bedroom-wardrobes",
        image: "/images/products/bedroom-wardrobes/walk-in-closets/Luxury-Italian-Style-Walk-in-Closet-with-Glass-Doors-obw22-l01-1.jpg",
        description: "Intelligent storage solutions wrapped in uncompromising elegance."
      },
      { 
        title: "Bathroom", 
        href: "/products/bathroom",
        image: "/images/products/bathroom/wall-mounted-vanities/luxury-bathroom-vanities-floating-design-obv22-my-1.jpg",
        description: "Floating and freestanding vanities for the modern spa."
      },
      { 
        title: "Whole House Solution", 
        href: "/products/home-solutions",
        image: "/images/products/home-solutions/modern-whole-house-custom-cabinetry-design-1.jpg",
        description: "Cohesive, integrated design language across every room."
      },
      { 
        title: "Furniture", 
        href: "/products/furniture",
        image: "/images/products/furniture/Modern-Style-Living-Room-3-1-2.jpg",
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
      { title: "About Oppolia Woodworths", href: "/about" },
      { title: "Oppolia Woodworths Factory", href: "/factory-tour" },
      { title: "Quality and After-Sales", href: "/quality-after-sales" },
      { title: "Our Team", href: "/team" },
    ],
  },
  {
    title: "WTI Academy",
    href: "/academy",
    children: [
      { title: "Academy Overview", href: "/academy" },
      { title: "Foundation Installer", href: "/academy/foundation" },
      { title: "Professional Installer", href: "/academy/professional" },
      { title: "Master Installer & Trainer", href: "/academy/master" },
      { title: "Course Modules", href: "/academy/modules" },
      { title: "Certification Pathway", href: "/academy/certification" },
      { title: "Admissions", href: "/academy/admissions" },
      { title: "Industry Partners", href: "/academy/partners" },
      { title: "Contact & Applications", href: "/academy/contact" },
    ],
  },
  {
    title: "Contact",
    href: "/contact",
    children: [
      { title: "FAQ", href: "/contact/faq" },
    ],
  },
];
