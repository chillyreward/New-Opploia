const fs = require('fs');
const path = require('path');

const filesToFix = [
  "app/products/bathroom/free-standing-bathroom-vanities/[slug]/page.tsx",
  "app/products/bathroom/wall-mounted-floating-bathroom-vanities/[slug]/page.tsx",
  "app/products/doors-windows/aluminum-doors-and-windows/[slug]/page.tsx",
  "app/products/doors-windows/interior-doors/[slug]/page.tsx",
  "app/products/doors-windows/wpc-doors/[slug]/page.tsx",
  "app/products/furniture/[slug]/page.tsx",
  "app/products/kitchen/island-kitchen/[slug]/page.tsx",
  "app/products/kitchen/l-shape-kitchen/[slug]/page.tsx",
  "app/products/kitchen/modern-kitchen/[slug]/page.tsx",
  "app/products/kitchen/straight-kitchen/[slug]/page.tsx",
  "app/products/kitchen/t-shape-kitchen/[slug]/page.tsx",
  "app/products/kitchen/u-shape-kitchen/[slug]/page.tsx",
  "app/products/wardrobe/built-in-wardrobes/[slug]/page.tsx",
  "app/products/wardrobe/custom-wardrobes/[slug]/page.tsx",
  "app/products/wardrobe/hinged-door-wardrobes/[slug]/page.tsx",
  "app/products/wardrobe/sliding-door-wardrobes/[slug]/page.tsx",
  "app/products/wardrobe/walk-in-closet/[slug]/page.tsx",
  "app/products/whole-house-solution/[slug]/page.tsx"
];

for (const file of filesToFix) {
  const fullPath = path.join(__dirname, "..", file);
  if (!fs.existsSync(fullPath)) {
    console.error(`File not found: ${fullPath}`);
    continue;
  }
  
  let content = fs.readFileSync(fullPath, 'utf8');
  
  // 1. Add import if it doesn't exist
  if (!content.includes('getProductImage')) {
    content = content.replace('import Link from "next/link";', 'import Link from "next/link";\nimport { getProductImage } from "@/lib/utils";');
  }

  // 2. Replace src={product.image} with src={getProductImage(product)}
  // The data structure can sometimes have imageUrl instead of image. The helper fixes that.
  content = content.replace(/src=\{product\.image\}/g, 'src={getProductImage(product)}');
  content = content.replace(/src=\{product\.imageUrl\}/g, 'src={getProductImage(product)}');
  
  // Make sure we didn't miss Next/Image components replacing them with img if any exist in the page
  // Looking at the modern-kitchen slug page, they use <img>. 
  
  fs.writeFileSync(fullPath, content);
  console.log(`Updated ${file}`);
}
