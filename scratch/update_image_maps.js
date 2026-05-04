const fs = require('fs');
const path = require('path');

function getFirstImage(dir) {
    const fullPath = path.join(process.cwd(), 'public', dir);
    if (!fs.existsSync(fullPath)) return null;
    const files = fs.readdirSync(fullPath).filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f));
    return files.length > 0 ? path.join(dir, files[0]).replace(/\\/g, '/') : null;
}

const wardrobeMapPath = path.join(process.cwd(), 'lib', 'data', 'image-maps', 'wardrobeImages.ts');
let wardrobeMap = fs.readFileSync(wardrobeMapPath, 'utf8');

const wardrobeMappings = {
    custom: '/images/products/bedroom-wardrobes/custom-wardrobes',
    builtIn: '/images/products/bedroom-wardrobes/built-in-wardrobes',
    walkIn: '/images/products/bedroom-wardrobes/walk-in-closets',
    hingedDoor: '/images/products/bedroom-wardrobes/hinged-door-wardrobes',
    slidingDoor: '/images/products/bedroom-wardrobes/sliding-door-wardrobes'
};

for (const [key, dir] of Object.entries(wardrobeMappings)) {
    const img = getFirstImage(dir);
    if (img) {
        const regex = new RegExp(`${key}: ".*"`, 'g');
        wardrobeMap = wardrobeMap.replace(regex, `${key}: "/${img}"`);
    }
}
fs.writeFileSync(wardrobeMapPath, wardrobeMap);

// Doors & Windows
const doorsMapPath = path.join(process.cwd(), 'lib', 'data', 'image-maps', 'doorsWindowsImages.ts');
let doorsMap = fs.readFileSync(doorsMapPath, 'utf8');
const doorsMappings = {
    interior: '/images/products/doors-windows/interior-doors',
    wpc: '/images/products/doors-windows/wpc-doors',
    aluminum: '/images/products/doors-windows/aluminium-doors-windows'
};
for (const [key, dir] of Object.entries(doorsMappings)) {
    const img = getFirstImage(dir);
    if (img) {
        const regex = new RegExp(`${key}: ".*"`, 'g');
        doorsMap = doorsMap.replace(regex, `${key}: "/${img}"`);
    }
}
fs.writeFileSync(doorsMapPath, doorsMap);

// Bathroom
const bathroomMapPath = path.join(process.cwd(), 'lib', 'data', 'image-maps', 'bathroomImages.ts');
let bathroomMap = fs.readFileSync(bathroomMapPath, 'utf8');
const bathroomMappings = {
    wallMounted: '/images/products/bathroom/wall-mounted-vanities',
    floating: '/images/products/bathroom/floating-vanities',
    freeStanding: '/images/products/bathroom/free-standing-vanities'
};
for (const [key, dir] of Object.entries(bathroomMappings)) {
    const img = getFirstImage(dir);
    if (img) {
        const regex = new RegExp(`${key}: ".*"`, 'g');
        bathroomMap = bathroomMap.replace(regex, `${key}: "/${img}"`);
    }
}
fs.writeFileSync(bathroomMapPath, bathroomMap);

console.log('Updated all image maps with real images.');
