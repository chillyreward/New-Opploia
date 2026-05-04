export interface SlidingDoorWardrobeProduct {
  id: string;
  name: string;
  code: string;
  category: string;
  slug: string;
  productUrl: string;
  image: string;
  description: string;
}

export const slidingDoorWardrobeProducts: SlidingDoorWardrobeProduct[] = [
  {
    "id": "sliding-door-wardrobe-01",
    "name": "White Wardrobe With Mirror",
    "code": "OBW23-L03",
    "category": "Sliding Door Wardrobes",
    "slug": "white-wardrobe-with-mirror",
    "productUrl": "https://www.oppoliahome.com/product/wardrobe-with-mirror-obw23-l03/",
    // paste your local image path here: "/images/products/..."
    // paste your local image path here: "/images/products/..."
    "image": "/images/fallback/opolia-placeholder.webp",
    "description": "A white sliding wardrobe with mirror doors, designed to combine clean storage, visual brightness, and practical dressing functionality."
  },
  {
    "id": "sliding-door-wardrobe-02",
    "name": "White 3 Door Sliding Wardrobe with Dressing Table",
    "code": "OBW22-XY",
    "category": "Sliding Door Wardrobes",
    "slug": "white-3-door-sliding-wardrobe-with-dressing-table",
    "productUrl": "https://www.oppoliahome.com/product/sliding-wardrobe-obw22-xy/",
    // paste your local image path here: "/images/products/..."
    // paste your local image path here: "/images/products/..."
    "image": "/images/fallback/opolia-placeholder.webp",
    "description": "A white three-door sliding wardrobe with an integrated dressing table, offering compact storage and vanity functionality in one refined bedroom unit."
  }
];
