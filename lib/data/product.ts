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
        image: "https://images.unsplash.com/photo-1556910103-1c02745a872f?q=80&w=2070&auto=format&fit=crop", // Premium Kitchen Interior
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
        title: "Bedroom",
        description: "Your personal sanctuary. Intelligent storage solutions wrapped in uncompromising elegance.",
        href: "/products/bedroom",
        image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=2080&auto=format&fit=crop", // Luxury Wardrobe/Bedroom
        subcategories: [
            { title: "Custom Wardrobes", href: "/products/bedroom/custom-wardrobe" },
            { title: "Built-In Wardrobes", href: "/products/bedroom/built-in-wardrobes" },
            { title: "Walk-In Closets", href: "/products/bedroom/walk-in-closet" },
            { title: "Hinged Door", href: "/products/bedroom/hinged-door-wardrobe" },
            { title: "Sliding Door", href: "/products/bedroom/sliding-door-wardrobe" },
        ],
    },
    {
        id: "bathroom",
        title: "Bathroom",
        description: "Refined tranquility. Floating and freestanding vanities crafted for the modern spa experience.",
        href: "/products/bathroom",
        image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=2069&auto=format&fit=crop", // Minimalist Bathroom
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
        href: "/products/doors-and-windows",
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop", // Modern Interior Door
        subcategories: [
            { title: "Interior Doors", href: "/products/doors-and-windows/interior-doors" },
            { title: "WPC Doors", href: "/products/doors-and-windows/wpc-doors" },
            { title: "Aluminum Doors & Windows", href: "/products/doors-and-windows/aluminum-doors-and-windows" },
        ],
    },
    {
        id: "whole-home",
        title: "Whole Home Solutions",
        description: "Cohesive, integrated design language applied seamlessly across every room of your residence.",
        href: "/products/whole-home-solutions",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2067&auto=format&fit=crop", // Open plan living
        subcategories: [],
    },
    {
        id: "furniture",
        title: "Furniture",
        description: "Curated freestanding pieces to complement our bespoke architectural joinery.",
        href: "/products/furniture",
        image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=2068&auto=format&fit=crop", // Premium furniture piece
        subcategories: [],
    },
];