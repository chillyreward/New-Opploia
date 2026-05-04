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
    // paste your local image path here: "/images/products/..."
    image: "/images/homepage/hero.png",
  },
  visualBreak: {
    title: "Where Design Meets Precision",
    // paste your local image path here: "/images/products/..."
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
        // paste your local image path here: "/images/products/..."
        image: "/images/products/kitchen/modern-kitchen/modern-white-scandinavian-kitchen-design-obk22-l01-1.jpg",
        href: "/products/kitchen",
        gridClass: "col-span-12 lg:col-span-8",
        aspectRatio: "aspect-[4/3]",
      },
      {
        title: "Wardrobe",
        description: "Intelligent storage solutions wrapped in uncompromising elegance.",
        // paste your local image path here: "/images/products/..."
        image: "/images/products/bedroom-wardrobes/walk-in-closet/Luxury-Italian-Style-Walk-in-Closet-with-Glass-Doors-obw22-l01-1.jpg",
        href: "/products/bedroom-wardrobes",
        gridClass: "col-span-12 md:col-span-6 lg:col-span-4",
        aspectRatio: "aspect-[3/4]",
        wrapperClass: "lg:mt-32",
      },
      {
        title: "Bathroom",
        // paste your local image path here: "/images/products/..."
        image: "/images/products/bathroom/wall-mounted-floating-vanities/luxury-bathroom-vanities-floating-design-obv22-my-1.jpg",
        href: "/products/bathroom",
        gridClass: "col-span-12 md:col-span-6 lg:col-span-5",
        aspectRatio: "aspect-square",
        wrapperClass: "lg:ml-auto",
      },
      {
        title: "Doors & Windows",
        // paste your local image path here: "/images/products/..."
        image: "/images/products/doors-windows/aluminum-doors-windows/Slim-Frame-Aluminum-Sliding-Door-System-1.jpg",
        href: "/products/doors-windows",
        gridClass: "col-span-12 md:col-span-6 lg:col-span-4",
        aspectRatio: "aspect-[4/5]",
        wrapperClass: "lg:-mt-24",
      },
      {
        title: "Whole Home Solution",
        // paste your local image path here: "/images/products/..."
        image: "/images/products/home-solutions/modern-whole-house-custom-cabinetry-design-1.jpg",
        href: "/products/home-solutions",
        gridClass: "col-span-12 md:col-span-6 lg:col-span-4",
        aspectRatio: "aspect-[4/3]",
        wrapperClass: "mt-12 lg:mt-0 lg:ml-16",
      },
      {
        title: "Furniture",
        // paste your local image path here: "/images/products/..."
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
    // paste your local image path here: "/images/products/..."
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
