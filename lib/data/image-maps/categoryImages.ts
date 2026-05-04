const FALLBACK = "/images/fallback/opolia-placeholder.webp";

export const categoryImages = {
  kitchen: "/images/products/kitchen/modern-kitchen/modern-white-scandinavian-kitchen-design-obk22-l01-1.jpg",
  wardrobe: "/images/products/bedroom-wardrobes/walk-in-closet/Luxury-Italian-Style-Walk-in-Closet-with-Glass-Doors-obw22-l01-1.jpg",
  bathroom: "/images/products/bathroom/wall-mounted-floating-vanities/luxury-bathroom-vanities-floating-design-obv22-my-1.jpg",
  doorsWindows: "/images/products/doors-windows/aluminum-doors-windows/Slim-Frame-Aluminum-Sliding-Door-System-1.jpg",
  wholeHouse: "/images/products/home-solutions/modern-whole-house-custom-cabinetry-design-1.jpg",
  furniture: "/images/products/furniture/Modern-Minimalist-L-Shaped-Fabric-Sofa-Design-1.jpg",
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
