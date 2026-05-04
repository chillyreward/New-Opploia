export const homepageData = {
  hero: {
    title: "Design Your Dream Home",
    subtitle: "Architectural excellence meets meticulous craftsmanship. Discover bespoke solutions tailored for the most discerning palates.",
    primaryCta: {
      text: "EXPLORE COLLECTIONS",
      href: "/products",
    },
    secondaryCta: {
      text: "VIEW PROJECTS",
      href: "/showcase",
    },
    image: "/images/homepage/hero.png",
  },
  visualBreak: {
    title: "Where Design Meets Precision",
    image: "/images/homepage/precision.png",
  },
  categoryGrid: {
    label: "THE COLLECTION",
    title: "Curated Spaces",
    viewAllLink: {
      text: "VIEW ALL CATEGORIES",
      href: "/products",
    },
    items: [
      {
        title: "Kitchen",
        description: "Bespoke culinary spaces blending technology with craftsmanship.",
        image: "/images/products/kitchen/modern-kitchen/modern-white-scandinavian-kitchen-design-obk22-l01-1.jpg",
        href: "/products/kitchen",
        gridClass: "col-span-12 lg:col-span-8",
        aspectRatio: "aspect-[4/3]",
      },
      {
        title: "Bedroom & Wardrobes",
        description: "Intelligent storage solutions wrapped in uncompromising elegance.",
        image: "/images/products/bedroom-wardrobes/walk-in-closets/Luxury-Italian-Style-Walk-in-Closet-with-Glass-Doors-obw22-l01-1.jpg",
        href: "/products/bedroom-wardrobes",
        gridClass: "col-span-12 md:col-span-6 lg:col-span-4",
        aspectRatio: "aspect-[3/4]",
        wrapperClass: "lg:mt-32",
      },
      {
        title: "Bathroom",
        description: "Sophisticated vanity systems for the modern sanctuary.",
        image: "/images/products/bathroom/wall-mounted-vanities/luxury-bathroom-vanities-floating-design-obv22-my-1.jpg",
        href: "/products/bathroom",
        gridClass: "col-span-12 md:col-span-6 lg:col-span-5",
        aspectRatio: "aspect-square",
        wrapperClass: "lg:ml-auto",
      },
      {
        title: "Doors & Windows",
        description: "Precision-engineered transitions for architectural excellence.",
        image: "/images/products/doors-windows/aluminium-doors-windows/Slim-Frame-Aluminum-Sliding-Door-System-1.jpg",
        href: "/products/doors-windows",
        gridClass: "col-span-12 md:col-span-6 lg:col-span-4",
        aspectRatio: "aspect-[4/5]",
        wrapperClass: "lg:-mt-24",
      },
      {
        title: "Whole Home Solution",
        description: "Coordinated interior systems that unify your entire residence.",
        image: "/images/products/home-solutions/modern-whole-house-custom-cabinetry-design-1.jpg",
        href: "/products/home-solutions",
        gridClass: "col-span-12 md:col-span-6 lg:col-span-4",
        aspectRatio: "aspect-[4/3]",
        wrapperClass: "mt-12 lg:mt-0 lg:ml-16",
      },
      {
        title: "Furniture",
        description: "Curated signature pieces for refined luxury living.",
        image: "/images/products/furniture/Modern-Minimalist-L-Shaped-Fabric-Sofa-Design-1.jpg",
        href: "/products/furniture",
        gridClass: "col-span-12 lg:col-span-8",
        aspectRatio: "aspect-[21/9]",
        wrapperClass: "mt-12 lg:mt-16",
      },
    ],
  },
  about: {
    heading: "A Legacy of Architectural Excellence",
    paragraphs: [
      "At Oppolia Woodworths, we believe that the spaces we inhabit shape our daily experiences. Our commitment is to design and craft environments that reflect uncompromising quality and timeless elegance.",
      "By marrying cutting-edge manufacturing technology with artisanal attention to detail, we deliver bespoke solutions that seamlessly integrate into the most sophisticated architectural frameworks.",
    ],
    cta: {
      text: "DISCOVER OUR STORY",
      href: "/about",
    },
    image: "/images/about/legacy.png",
  },
  signatureStrip: {
    title: "The Details That Define Us",
    images: [
      {
        alt: "Texture Detail 1",
        image: "/images/details/handle.png",
      },
      {
        alt: "Hardware Detail",
        image: "/images/details/lighting.png",
      },
      {
        alt: "Material Detail",
        image: "/images/details/marble.png",
      },
    ],
  },
};
