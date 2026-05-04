const fs = require('fs');
const path = require('path');

const filesToFix = [
  "app/products/bathroom/free-standing-bathroom-vanities/[slug]/page.tsx",
  "app/products/bathroom/wall-mounted-floating-bathroom-vanities/[slug]/page.tsx",
  "app/products/doors-windows/aluminum-doors-windows/[slug]/page.tsx",
  "app/products/doors-windows/interior-doors/[slug]/page.tsx",
  "app/products/doors-windows/wpc-doors/[slug]/page.tsx",
  "app/products/furniture/[slug]/page.tsx",
  "app/products/kitchen/island-kitchen/[slug]/page.tsx",
  "app/products/kitchen/l-shape-kitchen/[slug]/page.tsx",
  "app/products/kitchen/modern-kitchen/[slug]/page.tsx",
  "app/products/kitchen/straight-kitchen/[slug]/page.tsx",
  "app/products/kitchen/t-shape-kitchen/[slug]/page.tsx",
  "app/products/kitchen/u-shape-kitchen/[slug]/page.tsx",
  "app/products/bedroom-wardrobes/built-in-bedroom-wardrobes/[slug]/page.tsx",
  "app/products/bedroom-wardrobes/custom-bedroom-wardrobes/[slug]/page.tsx",
  "app/products/bedroom-wardrobes/hinged-door-bedroom-wardrobes/[slug]/page.tsx",
  "app/products/bedroom-wardrobes/sliding-door-bedroom-wardrobes/[slug]/page.tsx",
  "app/products/bedroom-wardrobes/walk-in-closet/[slug]/page.tsx",
  "app/products/home-solutions/[slug]/page.tsx"
];

for (const file of filesToFix) {
  const fullPath = path.join(__dirname, "..", file);
  if (!fs.existsSync(fullPath)) {
    console.error(`File not found: ${fullPath}`);
    continue;
  }
  
  let content = fs.readFileSync(fullPath, 'utf8');
  
  // 1. Swap import
  content = content.replace('import { getProductImage } from "@/lib/utils";', 'import { SafeImage } from "@/components/ui/SafeImage";');

  // 2. Replace <img src={getProductImage(product)} ... /> with <SafeImage src={product?.image} ... />
  content = content.replace(/<img\s+src=\{getProductImage\(product\)\}/g, '<SafeImage\n              src={product?.image}');
  
  // 3. Make sure the closing tag is correct if it was <img ... /> -> <SafeImage ... />
  // We'll just replace <img with <SafeImage and <img> -> </SafeImage> is not needed since it's self closing in Next/React if no children
  // But wait, the previous script replaced `src={product.image}` with `src={getProductImage(product)}`
  // We already replaced `<img src={...}`
  // Let's just do a blanket regex for <img and replace with <SafeImage for the hero image.
  content = content.replace(/<img/g, '<SafeImage');

  fs.writeFileSync(fullPath, content);
  console.log(`Updated ${file}`);
}
