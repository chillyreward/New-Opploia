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
        // paste your local image path here: "/images/products/..."
    // paste your local image path here: "/images/products/..."
    image: "/images/fallback/opolia-placeholder.webp",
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
        href: "/products/wardrobe",
        // paste your local image path here: "/images/products/..."
    // paste your local image path here: "/images/products/..."
    image: "/images/fallback/opolia-placeholder.webp",
        subcategories: [
            { title: "Custom Wardrobes", href: "/products/wardrobe/custom-wardrobes" },
            { title: "Built-In Wardrobes", href: "/products/wardrobe/built-in-wardrobes" },
            { title: "Walk-In Closets", href: "/products/wardrobe/walk-in-closet" },
            { title: "Hinged Door", href: "/products/wardrobe/hinged-door-wardrobes" },
            { title: "Sliding Door", href: "/products/wardrobe/sliding-door-wardrobes" },
        ],
    },
    {
        id: "bathroom",
        title: "Bathroom",
        description: "Refined tranquility. Floating and freestanding vanities crafted for the modern spa experience.",
        href: "/products/bathroom",
        // paste your local image path here: "/images/products/..."
    // paste your local image path here: "/images/products/..."
    image: "/images/fallback/opolia-placeholder.webp",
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
        // paste your local image path here: "/images/products/..."
    // paste your local image path here: "/images/products/..."
    image: "/images/fallback/opolia-placeholder.webp",
        subcategories: [
            { title: "Interior Doors", href: "/products/doors-windows/interior-doors" },
            { title: "WPC Doors", href: "/products/doors-windows/wpc-doors" },
            { title: "Aluminum Doors & Windows", href: "/products/doors-windows/aluminum-doors-and-windows" },
        ],
    },
    {
        id: "whole-home",
        title: "Whole Home Solutions",
        description: "Cohesive, integrated design language applied seamlessly across every room of your residence.",
        href: "/products/whole-house-solution",
        // paste your local image path here: "/images/products/..."
    // paste your local image path here: "/images/products/..."
    image: "/images/fallback/opolia-placeholder.webp",
        subcategories: [],
    },
    {
        id: "furniture",
        title: "Furniture",
        description: "Curated freestanding pieces to complement our bespoke architectural joinery.",
        href: "/products/furniture",
        // paste your local image path here: "/images/products/..."
    // paste your local image path here: "/images/products/..."
    image: "/images/fallback/opolia-placeholder.webp",
        subcategories: [],
    },
];
