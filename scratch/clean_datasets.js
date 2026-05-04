const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'lib', 'data');
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.ts') && f !== 'navigation.ts' && f !== 'utils.ts');

const FALLBACK_IMAGE = '"/images/fallback/opolia-placeholder.webp"';

for (const file of files) {
  const filePath = path.join(dataDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // 1. Remove old unused image fields (imageUrl, src, thumbnail, coverImage)
  // We make sure it ends with a comma (optional)
  content = content.replace(/\s*"?imageUrl"?:.*?(?:,|$)/g, '');
  content = content.replace(/\s*"?src"?:.*?(?:,|$)/g, '');
  content = content.replace(/\s*"?thumbnail"?:.*?(?:,|$)/g, '');
  content = content.replace(/\s*"?coverImage"?:.*?(?:,|$)/g, '');

  // 2. Replace image field and add instructional comment
  content = content.replace(/("?image"?:\s*)(".*?"|`.*?`|'.*?')/g, (match, p1) => {
    return `// paste your local image path here: "/images/products/..."\n    ${p1.trim()} ${FALLBACK_IMAGE}`;
  });

  fs.writeFileSync(filePath, content);
  console.log(`Cleaned ${file}`);
}
