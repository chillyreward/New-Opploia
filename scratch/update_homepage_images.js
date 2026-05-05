const fs = require('fs');
const path = require('path');

function getFirstImage(dir) {
    const fullPath = path.join(process.cwd(), 'public', dir);
    if (!fs.existsSync(fullPath)) return null;
    const files = fs.readdirSync(fullPath).filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f));
    return files.length > 0 ? path.join(dir, files[0]).replace(/\\/g, '/') : null;
}

const homepagePath = path.join(process.cwd(), 'lib', 'data', 'homepage.ts');
let content = fs.readFileSync(homepagePath, 'utf8');

const mappings = {
    'Kitchen': '/images/products/kitchen/modern-kitchen',
    'Bedroom & Wardrobes': '/images/products/bedroom-wardrobes/walk-in-closets',
    'Bathroom': '/images/products/bathroom/wall-mounted-vanities',
    'Doors & Windows': '/images/products/doors-windows/aluminium-doors-windows',
    'Whole Home Solution': '/images/products/home-solutions',
    'Furniture': '/images/products/furniture'
};

for (const [title, dir] of Object.entries(mappings)) {
    const img = getFirstImage(dir);
    if (img) {
        // Find the object with this title and replace its image
        const regex = new RegExp(`title:\\s*"${title}",[\\s\\S]*?image:\\s*".*?"`, 'g');
        content = content.replace(regex, (match) => {
            return match.replace(/image:\s*".*?"/, `image: "/${img}"`);
        });
    }
}

fs.writeFileSync(homepagePath, content);
console.log('Updated homepage.ts with real images.');
