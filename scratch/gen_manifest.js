const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(fullPath));
        } else {
            if (/\.(jpg|jpeg|png|webp|svg)$/i.test(file)) {
                results.push({
                    name: file,
                    relPath: path.relative(path.join(process.cwd(), 'public'), fullPath).replace(/\\/g, '/')
                });
            }
        }
    });
    return results;
}

const imagesDir = path.join(process.cwd(), 'public', 'images', 'products');
const allImages = walk(imagesDir);
fs.writeFileSync('scratch/image_manifest.json', JSON.stringify(allImages, null, 2));
console.log(`Found ${allImages.length} images.`);
