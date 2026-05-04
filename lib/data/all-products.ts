import { modernKitchenProducts } from "./modern-kitchen-data";
import { islandKitchenProducts } from "./island-kitchen-data";
import { lShapeKitchenProducts } from "./l-shape-kitchen-data";
import { uShapeKitchenProducts } from "./u-shape-kitchen-data";
import { straightKitchenProducts } from "./straight-kitchen-data";
import { tShapeKitchenProducts } from "./t-shape-kitchen-data";
import { builtInWardrobeProducts } from "./built-in-bedroom-wardrobes-data";
import { customWardrobeProducts } from "./custom-bedroom-wardrobes-data";
import { hingedDoorWardrobeProducts } from "./hinged-door-bedroom-wardrobes-data";
import { slidingDoorWardrobeProducts } from "./sliding-door-bedroom-wardrobes-data";
import { walkInClosetProducts } from "./walk-in-closet-data";
import { bathroomFloatingVanityProducts } from "./bathroom-floating-vanity-data";
import { bathroomFreestandingVanityProducts } from "./bathroom-freestanding-vanity-data";
import { interiorDoorProducts } from "./interior-door-data";
import { wpcDoorProducts } from "./wpc-door-data";
import { aluminumDoorWindowProducts } from "./aluminum-door-window-data";
import { wholeHouseSolutionProducts } from "./home-solutions-data";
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
  ...lShapeKitchenProducts.map(p => ({ ...p, href: `/products/kitchen/l-shaped-kitchen/${p.slug}` })),
  ...uShapeKitchenProducts.map(p => ({ ...p, href: `/products/kitchen/u-shaped-kitchen/${p.slug}` })),
  ...straightKitchenProducts.map(p => ({ ...p, href: `/products/kitchen/straight-kitchen/${p.slug}` })),
  ...tShapeKitchenProducts.map(p => ({ ...p, href: `/products/kitchen/t-shaped-kitchen/${p.slug}` })),

  // Wardrobe
  ...builtInWardrobeProducts.map(p => ({ ...p, href: `/products/bedroom-wardrobes/built-in-wardrobes/${p.slug}` })),
  ...customWardrobeProducts.map(p => ({ ...p, href: `/products/bedroom-wardrobes/custom-wardrobes/${p.slug}` })),
  ...hingedDoorWardrobeProducts.map(p => ({ ...p, href: `/products/bedroom-wardrobes/hinged-door-wardrobes/${p.slug}` })),
  ...slidingDoorWardrobeProducts.map(p => ({ ...p, href: `/products/bedroom-wardrobes/sliding-door-wardrobes/${p.slug}` })),
  ...walkInClosetProducts.map(p => ({ ...p, href: `/products/bedroom-wardrobes/walk-in-closets/${p.slug}` })),

  // Bathroom
  ...bathroomFloatingVanityProducts.map(p => ({ ...p, href: `/products/bathroom/floating/${p.slug}` })),
  ...bathroomFreestandingVanityProducts.map(p => ({ ...p, href: `/products/bathroom/free-standing/${p.slug}` })),

  // Doors & Windows
  ...interiorDoorProducts.map(p => ({ ...p, href: `/products/doors-windows/interior-doors/${p.slug}` })),
  ...wpcDoorProducts.map(p => ({ ...p, href: `/products/doors-windows/wpc-doors/${p.slug}` })),
  ...aluminumDoorWindowProducts.map(p => ({ ...p, href: `/products/doors-windows/aluminium-doors-windows/${p.slug}` })),

  // Whole House
  ...wholeHouseSolutionProducts.map(p => ({ ...p, href: `/products/home-solutions/${p.slug}` })),

  // Furniture
  ...furnitureProducts.map(p => ({ ...p, href: `/products/furniture/${p.slug}` })),
];
