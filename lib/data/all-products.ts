import { modernKitchenProducts } from "./modern-kitchen-data";
import { islandKitchenProducts } from "./island-kitchen-data";
import { lShapeKitchenProducts } from "./l-shape-kitchen-data";
import { uShapeKitchenProducts } from "./u-shape-kitchen-data";
import { straightKitchenProducts } from "./straight-kitchen-data";
import { tShapeKitchenProducts } from "./t-shape-kitchen-data";
import { builtInWardrobeProducts } from "./built-in-wardrobe-data";
import { customWardrobeProducts } from "./custom-wardrobe-data";
import { hingedDoorWardrobeProducts } from "./hinged-door-wardrobe-data";
import { slidingDoorWardrobeProducts } from "./sliding-door-wardrobe-data";
import { walkInClosetProducts } from "./walk-in-closet-data";
import { bathroomFloatingVanityProducts } from "./bathroom-floating-vanity-data";
import { bathroomFreestandingVanityProducts } from "./bathroom-freestanding-vanity-data";
import { interiorDoorProducts } from "./interior-door-data";
import { wpcDoorProducts } from "./wpc-door-data";
import { aluminumDoorWindowProducts } from "./aluminum-door-window-data";
import { wholeHouseSolutionProducts } from "./whole-house-solution-data";
import { furnitureProducts } from "./furniture-data";

export interface SearchProduct {
  id: string | number;
  name: string;
  category: string;
  image: string;
  href: string;
  slug: string;
}

export const allProducts: SearchProduct[] = [
  // Kitchen
  ...modernKitchenProducts.map(p => ({ ...p, href: `/products/kitchen/modern-kitchen/${p.slug}` })),
  ...islandKitchenProducts.map(p => ({ ...p, href: `/products/kitchen/island-kitchen/${p.slug}` })),
  ...lShapeKitchenProducts.map(p => ({ ...p, href: `/products/kitchen/l-shape-kitchen/${p.slug}` })),
  ...uShapeKitchenProducts.map(p => ({ ...p, href: `/products/kitchen/u-shape-kitchen/${p.slug}` })),
  ...straightKitchenProducts.map(p => ({ ...p, href: `/products/kitchen/straight-kitchen/${p.slug}` })),
  ...tShapeKitchenProducts.map(p => ({ ...p, href: `/products/kitchen/t-shape-kitchen/${p.slug}` })),

  // Wardrobe
  ...builtInWardrobeProducts.map(p => ({ ...p, href: `/products/wardrobe/built-in-wardrobes/${p.slug}` })),
  ...customWardrobeProducts.map(p => ({ ...p, href: `/products/wardrobe/custom-wardrobes/${p.slug}` })),
  ...hingedDoorWardrobeProducts.map(p => ({ ...p, href: `/products/wardrobe/hinged-door-wardrobes/${p.slug}` })),
  ...slidingDoorWardrobeProducts.map(p => ({ ...p, href: `/products/wardrobe/sliding-door-wardrobes/${p.slug}` })),
  ...walkInClosetProducts.map(p => ({ ...p, href: `/products/wardrobe/walk-in-closet/${p.slug}` })),

  // Bathroom
  ...bathroomFloatingVanityProducts.map(p => ({ ...p, href: `/products/bathroom/floating/${p.slug}` })),
  ...bathroomFreestandingVanityProducts.map(p => ({ ...p, href: `/products/bathroom/free-standing/${p.slug}` })),

  // Doors & Windows
  ...interiorDoorProducts.map(p => ({ ...p, href: `/products/doors-windows/interior-doors/${p.slug}` })),
  ...wpcDoorProducts.map(p => ({ ...p, href: `/products/doors-windows/wpc-doors/${p.slug}` })),
  ...aluminumDoorWindowProducts.map(p => ({ ...p, href: `/products/doors-windows/aluminum-doors-and-windows/${p.slug}` })),

  // Whole House
  ...wholeHouseSolutionProducts.map(p => ({ ...p, href: `/products/whole-house-solution/${p.slug}` })),

  // Furniture
  ...furnitureProducts.map(p => ({ ...p, href: `/products/furniture/${p.slug}` })),
];
