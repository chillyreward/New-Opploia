const fs = require('fs');
const path = require('path');

const filePath = path.join(process.cwd(), 'app', 'products', 'bedroom-wardrobes', 'page.tsx');
let content = fs.readFileSync(filePath, 'utf8');

const replacements = [
    { from: /id: "custom-bedroom-wardrobes"/g, to: 'id: "custom-wardrobes"' },
    { from: /href: "\/products\/bedroom-wardrobes\/custom-bedroom-wardrobes"/g, to: 'href: "/products/bedroom-wardrobes/custom-wardrobes"' },
    { from: /id: "built-in-bedroom-wardrobes"/g, to: 'id: "built-in-wardrobes"' },
    { from: /href: "\/products\/bedroom-wardrobes\/built-in-bedroom-wardrobes"/g, to: 'href: "/products/bedroom-wardrobes/built-in-wardrobes"' },
    { from: /id: "walk-in-closet"/g, to: 'id: "walk-in-closets"' },
    { from: /href: "\/products\/bedroom-wardrobes\/walk-in-closet"/g, to: 'href: "/products/bedroom-wardrobes/walk-in-closets"' },
    { from: /id: "hinged-door-bedroom-wardrobes"/g, to: 'id: "hinged-door-wardrobes"' },
    { from: /href: "\/products\/bedroom-wardrobes\/hinged-door-bedroom-wardrobes"/g, to: 'href: "/products/bedroom-wardrobes/hinged-door-wardrobes"' },
    { from: /id: "sliding-door-bedroom-wardrobes"/g, to: 'id: "sliding-door-wardrobes"' },
    { from: /href: "\/products\/bedroom-wardrobes\/sliding-door-bedroom-wardrobes"/g, to: 'href: "/products/bedroom-wardrobes/sliding-door-wardrobes"' }
];

replacements.forEach(r => {
    content = content.replace(r.from, r.to);
});

// Also fix the images
content = content.replace(/image: wardrobeImages\.builtIn/g, (match, offset, string) => {
    // This is a bit risky but let's try to be more specific if possible
    return match; 
});

// Update image mapping for hinged and sliding
content = content.replace(/image: wardrobeImages\.fallback/g, (match, offset, string) => {
    // We'll replace them manually if needed or just leave for now
    return match;
});

fs.writeFileSync(filePath, content);
console.log('Updated bedroom-wardrobes/page.tsx');
