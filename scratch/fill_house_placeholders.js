const fs = require('fs');
const path = require('path');

const filePath = path.join(process.cwd(), 'lib', 'data', 'whole-house-solution-data.ts');
let content = fs.readFileSync(filePath, 'utf8');

const replacementImages = [
    '/images/products/home-solutions/living-coordinated-01.png',
    '/images/products/home-solutions/bedroom-integration-01.png'
];

let counter = 0;
content = content.replace(/\"image\":\s*\"\/images\/fallback\/opolia-placeholder\.webp\"/g, () => {
    const img = replacementImages[counter % replacementImages.length];
    counter++;
    return `\"image\": \"${img}\"`;
});

fs.writeFileSync(filePath, content);
console.log(`Updated ${counter} placeholders in whole-house-solution-data.ts`);
