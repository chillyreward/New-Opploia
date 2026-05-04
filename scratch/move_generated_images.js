const fs = require('fs');
const path = require('path');

const sourceDir = 'C:\\Users\\Lenny\\.gemini\\antigravity\\brain\\1bb6c637-4ce8-492d-9ccb-afe4028b53b4';
const publicDir = 'c:\\Users\\Lenny\\OneDrive\\Desktop\\TheOppolia\\public\\images';

const moveMap = {
    'hero_luxury_interior_1777925832007.png': 'homepage/hero.png',
    'precision_craftsmanship_detail_1777925853938.png': 'homepage/precision.png',
    'legacy_architectural_excellence_1777925873778.png': 'about/legacy.png',
    'detail_cabinet_handle_1777925891668.png': 'details/handle.png',
    'detail_bedroom-wardrobes_lighting_1777925911764.png': 'details/lighting.png',
    'detail_marble_texture_1777925934226.png': 'details/marble.png'
};

Object.entries(moveMap).forEach(([src, dest]) => {
    const srcPath = path.join(sourceDir, src);
    const destPath = path.join(publicDir, dest);
    if (fs.existsSync(srcPath)) {
        fs.copyFileSync(srcPath, destPath);
        console.log(`Copied: ${src} -> ${dest}`);
    } else {
        console.log(`Not found: ${src}`);
    }
});
