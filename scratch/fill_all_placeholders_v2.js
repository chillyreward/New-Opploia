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

    // Determine category based on filename (more specific first)
    let categoryKey = 'home-solutions';
    if (file.includes('wardrobe') || file.includes('closet')) categoryKey = 'bedroom-wardrobes';
    else if (file.includes('kitchen')) categoryKey = 'kitchen';
    else if (file.includes('bathroom')) categoryKey = 'bathroom';
    else if (file.includes('furniture')) categoryKey = 'furniture';
    else if (file.includes('door') || file.includes('window')) categoryKey = 'doors-windows';

    const fallback = fallbacks[categoryKey];

    // Regex to match any image that isn't pointing to a real file path (or is a placeholder)
    const regex = /\"image\":\s*\"(\/images\/fallback\/opolia-placeholder\.webp|#|)\"/g;
    
    // Also check for wrong fallbacks (e.g. doors-windows in a wardrobe file)
    // Actually let's just focus on the ones that are still wrong.
    
    if (file.includes('wardrobe') && content.includes('/images/products/doors-windows/')) {
        content = content.replace(/\/images\/products\/doors-windows\/[^\"]+/g, fallbacks['bedroom-wardrobes']);
        changed = true;
    }

    if (regex.test(content)) {
        content = content.replace(regex, `\"image\": \"${fallback}\"`);
        changed = true;
    }

    if (changed) {
        fs.writeFileSync(filePath, content);
        console.log(`Filled/Fixed placeholders in ${file} with ${categoryKey} fallback`);
    }
});
