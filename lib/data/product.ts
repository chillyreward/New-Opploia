export interface Subcategory {
    title: string;
    href: string;
}

export interface ProductFamily {
    id: string;
    title: string;
    description: string;
    href: string;
    image: string;
    subcategories: Subcategory[];
}

export const productFamilies: ProductFamily[] = [
    {
        id: "kitchen",
        title: "Kitchen",
        description: "The culinary centerpiece. Bespoke designs blending cutting-edge technology with artisanal craftsmanship.",
        href: "/products/kitchen",
        image: "/images/products/kitchen/island-kitchen/modern-white-scandinavian-kitchen-design-obk22-l01-1.jpg",
        subcategories: [
            { title: "Modern Kitchen", href: "/products/kitchen/modern-kitchen" },
            { title: "Island Kitchen", href: "/products/kitchen/island-kitchen" },
            { title: "U-Shape Kitchen", href: "/products/kitchen/u-shape-kitchen" },
            { title: "L-Shape Kitchen", href: "/products/kitchen/l-shape-kitchen" },
            { title: "Straight Kitchen", href: "/products/kitchen/straight-kitchen" },
            { title: "T-Shape Kitchen", href: "/products/kitchen/t-shape-kitchen" },
        ],
    },
    {
        id: "bedroom",
        title: "Wardrobe",
        description: "Your personal sanctuary. Intelligent storage solutions wrapped in uncompromising elegance.",
        href: "/products/bedroom-wardrobes",
        image: "/images/products/bedroom-wardrobes/custom-wardrobes/dark-grey-custom-built-in-closet-with-island-obw23-m04-768x470.webp",
        subcategories: [
            { title: "Custom Wardrobes", href: "/products/bedroom-wardrobes/custom-bedroom-wardrobes" },
            { title: "Built-In Wardrobes", href: "/products/bedroom-wardrobes/built-in-bedroom-wardrobes" },
            { title: "Walk-In Closets", href: "/products/bedroom-wardrobes/walk-in-closet" },
            { title: "Hinged Door", href: "/products/bedroom-wardrobes/hinged-door-bedroom-wardrobes" },
            { title: "Sliding Door", href: "/products/bedroom-wardrobes/sliding-door-bedroom-wardrobes" },
        ],
    },
    {
        id: "bathroom",
        title: "Bathroom",
        description: "Refined tranquility. Floating and freestanding vanities crafted for the modern spa experience.",
        href: "/products/bathroom",
        image: "/images/products/bathroom/floating-vanities/luxury-bathroom-vanities-floating-design-obv22-my-1.jpg",
        subcategories: [
            { title: "Wall-Mounted", href: "/products/bathroom/wall-mounted" },
            { title: "Floating", href: "/products/bathroom/floating" },
            { title: "Freestanding", href: "/products/bathroom/free-standing" },
        ],
    },
    {
        id: "doors-windows",
        title: "Doors & Windows",
        description: "The architectural threshold. Precision-engineered interior and exterior transitions.",
        href: "/products/doors-windows",
        image: "/images/products/doors-windows/interior-doors/luxury-wooden-door-yde055d-3-1-1.jpg",
        subcategories: [
            { title: "Interior Doors", href: "/products/doors-windows/interior-doors" },
            { title: "WPC Doors", href: "/products/doors-windows/wpc-doors" },
            { title: "Aluminum Doors & Windows", href: "/products/doors-windows/aluminum-doors-windows" },
        ],
    },
    {
        id: "whole-home",
        title: "Whole Home Solutions",
        description: "Cohesive, integrated design language applied seamlessly across every room of your residence.",
        href: "/products/home-solutions",
        image: "/images/products/home-solutions/living-coordinated-01.png",
        subcategories: [],
    },
    {
        id: "furniture",
        title: "Furniture",
        description: "Curated freestanding pieces to complement our bespoke architectural joinery.",
        href: "/products/furniture",
        image: "/images/products/furniture/modern-living-room-with-leather-sofa.webp",
        subcategories: [],
    },
];
