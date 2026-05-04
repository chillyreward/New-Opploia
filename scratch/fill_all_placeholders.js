const fs = require('fs');
const path = require('path');

const dataDir = path.join(process.cwd(), 'lib', 'data');
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.ts'));

const fallbacks = {
    'kitchen': '/images/products/kitchen/modern-kitchen/modern-white-scandinavian-kitchen-design-obk22-l01-1.jpg',
    'bathroom': '/images/products/bathroom/luxury-vanity-fallback.png',
    'bedroom-wardrobes': '/images/products/bedroom-wardrobes/walk-in-closet/Luxury-Italian-Style-Walk-in-Closet-with-Glass-Doors-obw22-l01-1.jpg',
    'home-solutions': '/images/products/home-solutions/living-coordinated-01.png',
    'furniture': '/images/products/furniture/Modern-Minimalist-L-Shaped-Fabric-Sofa-Design-1.jpg',
    'doors-windows': '/images/products/doors-windows/aluminum-doors-windows/Slim-Frame-Aluminum-Sliding-Door-System-1.jpg'
};

files.forEach(file => {
    const filePath = path.join(dataDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;

    // Determine category based on filename
    let categoryKey = 'home-solutions';
    if (file.includes('kitchen')) categoryKey = 'kitchen';
    if (file.includes('bathroom')) categoryKey = 'bathroom';
    if (file.includes('wardrobe') || file.includes('closet')) categoryKey = 'bedroom-wardrobes';
    if (file.includes('furniture')) categoryKey = 'furniture';
    if (file.includes('door') || file.includes('window')) categoryKey = 'doors-windows';

    const fallback = fallbacks[categoryKey];

    const regex = /\"image\":\s*\"(\/images\/fallback\/opolia-placeholder\.webp|#|)\"/g;
    if (regex.test(content)) {
        content = content.replace(regex, `\"image\": \"${fallback}\"`);
        changed = true;
    }

    if (changed) {
        fs.writeFileSync(filePath, content);
        console.log(`Filled placeholders in ${file} with ${categoryKey} fallback`);
    }
});
