const FALLBACK = "/images/fallback/opolia-placeholder.webp";

export const categoryImages = {
  kitchen: "/images/products/kitchen/modern-kitchen/modern-white-scandinavian-kitchen-design-obk22-l01-1.jpg",
  wardrobe: "/images/products/bedroom-wardrobes/walk-in-closets/Luxury-Modern-Bedroom-Wardrobe-With-Island1-768x470.webp",
  bathroom: "/images/products/bathroom/wall-mounted-vanities/luxury-bathroom-vanities-floating-design-obv22-my-1.jpg",
  doorsWindows: "/images/products/doors-windows/aluminium-doors-windows/aluminium-double-glazed-sliding-doors-esd175m-1.jpg",
  wholeHouse: "/images/products/home-solutions/living-coordinated-01.png",
  furniture: "/images/products/furniture/Modern-Style-Living-Room-3-1-2.jpg",
  fallback: FALLBACK,
  
  getFallback: (category?: string) => {
    if (!category) return FALLBACK;
    const cat = category.toLowerCase();
    if (cat.includes('kitchen')) return categoryImages.kitchen;
    if (cat.includes('wardrobe') || cat.includes('bedroom') || cat.includes('closet')) return categoryImages.wardrobe;
    if (cat.includes('bathroom') || cat.includes('vanity')) return categoryImages.bathroom;
    if (cat.includes('door') || cat.includes('window')) return categoryImages.doorsWindows;
    if (cat.includes('whole') || cat.includes('home') || cat.includes('house')) return categoryImages.wholeHouse;
    if (cat.includes('furniture') || cat.includes('sofa')) return categoryImages.furniture;
    return FALLBACK;
  }
};
