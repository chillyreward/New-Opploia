// Category definitions for Kitchen section
export const kitchenSubcategories = [
    {
        id: "modern",
        title: "Modern Kitchen",
        description: "Sleek, minimal, and contemporary designs with clean lines and premium finishes.",
        href: "/products/kitchen/modern-kitchen",
        image: "https://www.oppoliahome.com/wp-content/uploads/2024/03/Two-Tone-Luxury-Style-Kitchen-Cabinets1-768x470.webp",
    },
    {
        id: "island",
        title: "Island Kitchen",
        description: "The ultimate culinary centerpiece featuring a standalone central island for prep and gathering.",
        href: "/products/kitchen/island-kitchen",
        image: "https://www.oppoliahome.com/wp-content/uploads/2024/06/moqi-minimalist-kitchen-cabinet-1.webp",
    },
    {
        id: "u-shape",
        title: "U-Shape Kitchen",
        description: "Maximum efficiency and storage with three connected walls of premium cabinetry.",
        href: "/products/kitchen/u-shape-kitchen",
        image: "https://www.oppoliahome.com/wp-content/uploads/2022/12/u-shaped-kitchen-with-peninsula-seating-obk22-m02-5-410x252.jpg",
    },
    {
        id: "l-shape",
        title: "L-Shape Kitchen",
        description: "An open, adaptable layout perfect for integrating dining spaces and modern living.",
        href: "/products/kitchen/l-shape-kitchen",
        image: "https://www.oppoliahome.com/wp-content/uploads/2023/03/l-shaped-kitchen-in-off-white-and-gold-blcc23074-1-410x252.jpg",
    },
    {
        id: "straight",
        title: "Straight Kitchen",
        description: "A single, continuous wall of elegant cabinetry ideal for minimalist or compact spaces.",
        href: "/products/kitchen/straight-kitchen",
        image: "https://www.oppoliahome.com/wp-content/uploads/2022/04/Contemporary-Parallel-White-Kitchen-Cabinets-Design-obk22-cha-1-1-410x252.jpg",
    },
    {
        id: "t-shape",
        title: "T-Shape Kitchen",
        description: "A bold architectural statement combining a main wall with a striking perpendicular peninsula.",
        href: "/products/kitchen/t-shape-kitchen",
        image: "https://www.oppoliahome.com/wp-content/uploads/2023/03/thermofoil-cabinets-kitchen-in-t-shaped-layout-blcc23072-1-410x252.jpg",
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
