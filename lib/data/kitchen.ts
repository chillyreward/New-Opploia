// Category definitions for Kitchen section
export const kitchenSubcategories = [
    {
        id: "modern",
        title: "Modern Kitchen",
        description: "Sleek, minimal, and contemporary designs with clean lines and premium finishes.",
        href: "/products/kitchen/modern-kitchen",
        image: "/images/products/kitchen/modern-kitchen/1-768x470.webp",
    },
    {
        id: "island",
        title: "Island Kitchen",
        description: "The ultimate culinary centerpiece featuring a standalone central island for prep and gathering.",
        href: "/products/kitchen/island-kitchen",
        image: "/images/products/kitchen/island-kitchen/1-768x470.webp",
    },
    {
        id: "u-shape",
        title: "U-Shape Kitchen",
        description: "Maximum efficiency and storage with three connected walls of premium cabinetry.",
        href: "/products/kitchen/u-shape-kitchen",
        image: "/images/products/kitchen/u-shaped-kitchen/modern-u-shaped-kitchen-layout-1.jpg",
    },
    {
        id: "l-shape",
        title: "L-Shape Kitchen",
        description: "An open, adaptable layout perfect for integrating dining spaces and modern living.",
        href: "/products/kitchen/l-shape-kitchen",
        image: "/images/products/kitchen/l-shaped-kitchen/modern-l-shaped-kitchen-design-1.jpg",
    },
    {
        id: "straight",
        title: "Straight Kitchen",
        description: "A single, continuous wall of elegant cabinetry ideal for minimalist or compact spaces.",
        href: "/products/kitchen/straight-kitchen",
        image: "/images/products/kitchen/straight-kitchen/modern-greige-and-dark-red-kitchen-cabinets-blcc23001-768x470.jpg",
    },
    {
        id: "t-shape",
        title: "T-Shape Kitchen",
        description: "A bold architectural statement combining a main wall with a striking perpendicular peninsula.",
        href: "/products/kitchen/t-shape-kitchen",
        image: "/images/products/kitchen/t-shaped-kitchen/modern-t-shaped-kitchen-layout-1.jpg",
    },
];

export interface KitchenProduct {
    id: string;
    name: string;
    category: string;
    image: string;
    description: string;
}

export const kitchenProducts: KitchenProduct[] = [
    // Note: Modern Kitchen products have been moved to modern-kitchen-data.ts
    // Other category products can be added here.
];
