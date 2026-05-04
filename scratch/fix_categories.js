const fs = require('fs');
const path = require('path');

function updatePage(file, imports, replacements) {
  const fullPath = path.join(__dirname, '..', 'app', 'products', file);
  if (!fs.existsSync(fullPath)) return;
  
  let content = fs.readFileSync(fullPath, 'utf8');
  
  if (!content.includes('SafeImage')) {
    content = content.replace('import Link from "next/link";', `import Link from "next/link";\n${imports}`);
  }
  
  for (const [oldRegex, newValue] of replacements) {
    content = content.replace(oldRegex, newValue);
  }
  
  content = content.replace(/<img/g, '<SafeImage');
  
  fs.writeFileSync(fullPath, content);
  console.log(`Updated ${file}`);
}

// Wardrobe
updatePage('bedroom-wardrobes/page.tsx', 
  `import { SafeImage } from "@/components/ui/SafeImage";\nimport { wardrobeImages } from "@/lib/data/image-maps/wardrobeImages";`,
  [
    [/image:\s*".*built-in-closet.*",/g, 'image: wardrobeImages.builtIn,'],
    [/image:\s*".*custom-bedroom-wardrobes.*",/g, 'image: wardrobeImages.custom,'],
    [/image:\s*".*walk-in-closet.*",/g, 'image: wardrobeImages.walkIn,'],
    [/image:\s*".*hinged-door.*",/g, 'image: wardrobeImages.hingedDoor,'],
    [/image:\s*".*sliding-door.*",/g, 'image: wardrobeImages.slidingDoor,'],
    // Catch-all generic replacement for any hardcoded url in bedroom-wardrobes page
    [/image:\s*"https:\/\/www\.oppoliahome\.com[^"]+",/g, 'image: wardrobeImages.fallback,']
  ]
);

// Bathroom
updatePage('bathroom/page.tsx', 
  `import { SafeImage } from "@/components/ui/SafeImage";\nimport { bathroomImages } from "@/lib/data/image-maps/bathroomImages";`,
  [
    [/image:\s*".*wall-mounted.*",/g, 'image: bathroomImages.wallMounted,'],
    [/image:\s*".*floating-vanities.*",/g, 'image: bathroomImages.wallMounted,'],
    [/image:\s*".*free-standing.*",/g, 'image: bathroomImages.freeStanding,'],
    [/image:\s*"https:\/\/www\.oppoliahome\.com[^"]+",/g, 'image: bathroomImages.fallback,']
  ]
);

// Doors & Windows
updatePage('doors-windows/page.tsx', 
  `import { SafeImage } from "@/components/ui/SafeImage";\nimport { doorsWindowsImages } from "@/lib/data/image-maps/doorsWindowsImages";`,
  [
    [/image:\s*".*interior-door.*",/g, 'image: doorsWindowsImages.interior,'],
    [/image:\s*".*wpc-door.*",/g, 'image: doorsWindowsImages.wpc,'],
    [/image:\s*".*aluminum.*",/g, 'image: doorsWindowsImages.aluminum,'],
    [/image:\s*"https:\/\/www\.oppoliahome\.com[^"]+",/g, 'image: doorsWindowsImages.fallback,']
  ]
);

// Whole House
updatePage('home-solutions/page.tsx', 
  `import { SafeImage } from "@/components/ui/SafeImage";\nimport { wholeHouseImages } from "@/lib/data/image-maps/wholeHouseImages";`,
  [
    [/image:\s*"https:\/\/www\.oppoliahome\.com[^"]+",/g, 'image: wholeHouseImages.main,']
  ]
);

// Furniture
updatePage('furniture/page.tsx', 
  `import { SafeImage } from "@/components/ui/SafeImage";\nimport { furnitureImages } from "@/lib/data/image-maps/furnitureImages";`,
  [
    [/image:\s*"https:\/\/www\.oppoliahome\.com[^"]+",/g, 'image: furnitureImages.main,']
  ]
);
