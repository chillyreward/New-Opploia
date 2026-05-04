const fs = require('fs');
const path = require('path');

const dataDir = path.join(process.cwd(), 'lib', 'data');
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.ts'));

const fallbacks = {
    'kitchen': '/images/products/kitchen/modern-kitchen/modern-white-scandinavian-kitchen-design-obk22-l01-1.jpg',
    'bathroom': '/images/products/bathroom/wall-mounted-vanities/luxury-bathroom-vanities-floating-design-obv22-my-1.jpg',
    'bedroom-wardrobes': '/images/products/bedroom-wardrobes/walk-in-closets/Luxury-Italian-Style-Walk-in-Closet-with-Glass-Doors-obw22-l01-1.jpg',
    'home-solutions': '/images/products/home-solutions/modern-whole-house-custom-cabinetry-design-1.jpg',
    'furniture': '/images/products/furniture/Modern-Minimalist-L-Shaped-Fabric-Sofa-Design-1.jpg',
    'doors-windows': '/images/products/doors-windows/aluminium-doors-windows/Slim-Frame-Aluminum-Sliding-Door-System-1.jpg'
};

files.forEach(file => {
    const filePath = path.join(dataDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;

    // Determine category based on filename
    let categoryKey = 'home-solutions';
    if (file.includes('kitchen')) categoryKey = 'kitchen';
    else if (file.includes('bathroom')) categoryKey = 'bathroom';
    else if (file.includes('wardrobe') || file.includes('closet')) categoryKey = 'bedroom-wardrobes';
    else if (file.includes('furniture')) categoryKey = 'furniture';
    else if (file.includes('door') || file.includes('window')) categoryKey = 'doors-windows';

    const fallback = fallbacks[categoryKey];

    // Replace various placeholders
    const placeholderRegex = /"image":\s*"(\/images\/fallback\/opolia-placeholder\.webp|image-coming-soon|#|)"/g;
    if (placeholderRegex.test(content)) {
        content = content.replace(placeholderRegex, `"image": "${fallback}"`);
        changed = true;
    }

    // Fix specific product names/slugs if needed
    if (file.includes('wardrobe')) {
        if (content.includes('bedroom-wardrobes-')) {
             // We'll leave the IDs as is for now unless broken
        }
    }

    if (changed) {
        fs.writeFileSync(filePath, content);
        console.log(`Updated placeholders in ${file} with ${categoryKey} fallback`);
    }
});
