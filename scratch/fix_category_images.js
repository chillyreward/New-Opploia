const fs = require('fs');
const path = require('path');

function getFirstImage(dir) {
    const fullPath = path.join(process.cwd(), 'public', dir);
    if (!fs.existsSync(fullPath)) return null;
    const files = fs.readdirSync(fullPath).filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f));
    return files.length > 0 ? '/' + path.join(dir, files[0]).replace(/\\/g, '/') : null;
}

const placeholder = '/images/fallback/opolia-placeholder.webp';

function processCategoryPage(filePath, dirMappings) {
    if (!fs.existsSync(filePath)) return;
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;
    
    // Find the array of subcategories
    const arrayRegex = /const\s+\w+\s+=\s+\[([\s\S]*?)\];/;
    const match = arrayRegex.exec(content);
    if (match) {
        let arrayContent = match[1];
        const itemRegex = /\{([\s\S]*?)\}/g;
        let itemMatch;
        let newArrayContent = arrayContent;
        
        while ((itemMatch = itemRegex.exec(arrayContent)) !== null) {
            let item = itemMatch[1];
            // Extract id and image
            const idMatch = /id:\s*"(.*?)"/.exec(item);
            if (idMatch) {
                const id = idMatch[1];
                const dir = dirMappings[id];
                if (dir) {
                    const img = getFirstImage(dir);
                    if (img) {
                        const newItem = item.replace(/image:\s*".*?"/, `image: "${img}"`);
                        newArrayContent = newArrayContent.replace(item, newItem);
                        changed = true;
                    }
                }
            }
        }
        
        if (changed) {
            content = content.replace(arrayContent, newArrayContent);
            fs.writeFileSync(filePath, content);
            console.log(`Updated images in ${filePath}`);
        }
    }
}

const allMappings = {
    'app/products/kitchen/page.tsx': {
        'modern-kitchen': 'images/products/kitchen/modern-kitchen',
        'island-kitchen': 'images/products/kitchen/island-kitchen',
        'u-shaped-kitchen': 'images/products/kitchen/u-shaped-kitchen',
        'l-shaped-kitchen': 'images/products/kitchen/l-shaped-kitchen',
        'straight-kitchen': 'images/products/kitchen/straight-kitchen',
        't-shaped-kitchen': 'images/products/kitchen/t-shaped-kitchen'
    },
    'app/products/bedroom-wardrobes/page.tsx': {
        'custom-wardrobes': 'images/products/bedroom-wardrobes/custom-wardrobes',
        'built-in-wardrobes': 'images/products/bedroom-wardrobes/built-in-wardrobes',
        'walk-in-closets': 'images/products/bedroom-wardrobes/walk-in-closets',
        'hinged-door-wardrobes': 'images/products/bedroom-wardrobes/hinged-door-wardrobes',
        'sliding-door-wardrobes': 'images/products/bedroom-wardrobes/sliding-door-wardrobes'
    },
    'app/products/bathroom/page.tsx': {
        'wall-mounted-vanities': 'images/products/bathroom/wall-mounted-vanities',
        'floating-vanities': 'images/products/bathroom/floating-vanities',
        'free-standing-vanities': 'images/products/bathroom/free-standing-vanities'
    },
    'app/products/doors-windows/page.tsx': {
        'interior-doors': 'images/products/doors-windows/interior-doors',
        'wpc-doors': 'images/products/doors-windows/wpc-doors',
        'aluminium-doors-windows': 'images/products/doors-windows/aluminium-doors-windows'
    },
    'app/products/home-solutions/page.tsx': {
        'whole-home-solutions': 'images/products/home-solutions',
        'living-room-solutions': 'images/products/home-solutions',
        'full-interior-solutions': 'images/products/home-solutions'
    },
    'app/products/furniture/page.tsx': {
        'living-room-furniture': 'images/products/furniture',
        'bedroom-furniture': 'images/products/furniture',
        'dining-furniture': 'images/products/furniture',
        'custom-furniture': 'images/products/furniture'
    }
};

for (const [file, mappings] of Object.entries(allMappings)) {
    processCategoryPage(path.join(process.cwd(), file), mappings);
}
