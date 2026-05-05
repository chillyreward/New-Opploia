const fs = require('fs');
const path = require('path');

function getFirstImage(dir) {
    const fullPath = path.join(process.cwd(), 'public', dir);
    if (!fs.existsSync(fullPath)) return null;
    const files = fs.readdirSync(fullPath).filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f));
    return files.length > 0 ? '/' + path.join(dir, files[0]).replace(/\\/g, '/') : null;
}

const mapDir = path.join(process.cwd(), 'lib', 'data', 'image-maps');
const mapFiles = fs.readdirSync(mapDir).filter(f => f.endsWith('.ts'));

const subDirMappings = {
    'kitchenImages.ts': {
        modern: '/images/products/kitchen/modern-kitchen',
        island: '/images/products/kitchen/island-kitchen',
        uShape: '/images/products/kitchen/u-shaped-kitchen',
        lShape: '/images/products/kitchen/l-shaped-kitchen',
        straight: '/images/products/kitchen/straight-kitchen',
        tShape: '/images/products/kitchen/t-shaped-kitchen'
    },
    'wardrobeImages.ts': {
        custom: '/images/products/bedroom-wardrobes/custom-wardrobes',
        builtIn: '/images/products/bedroom-wardrobes/built-in-wardrobes',
        walkIn: '/images/products/bedroom-wardrobes/walk-in-closets',
        hingedDoor: '/images/products/bedroom-wardrobes/hinged-door-wardrobes',
        slidingDoor: '/images/products/bedroom-wardrobes/sliding-door-wardrobes'
    },
    'doorsWindowsImages.ts': {
        interior: '/images/products/doors-windows/interior-doors',
        wpc: '/images/products/doors-windows/wpc-doors',
        aluminum: '/images/products/doors-windows/aluminium-doors-windows'
    },
    'bathroomImages.ts': {
        wallMounted: '/images/products/bathroom/wall-mounted-vanities',
        floating: '/images/products/bathroom/floating-vanities',
        freeStanding: '/images/products/bathroom/free-standing-vanities'
    }
};

for (const [file, mappings] of Object.entries(subDirMappings)) {
    const filePath = path.join(mapDir, file);
    if (!fs.existsSync(filePath)) continue;
    
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;
    
    for (const [key, dir] of Object.entries(mappings)) {
        const img = getFirstImage(dir);
        if (img) {
            const regex = new RegExp(`${key}:\\s*".*?"`, 'g');
            content = content.replace(regex, `${key}: "${img}"`);
            changed = true;
        }
    }
    
    if (changed) {
        fs.writeFileSync(filePath, content);
        console.log(`Updated ${file}`);
    }
}
