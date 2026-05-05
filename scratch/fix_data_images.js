const fs = require('fs');
const path = require('path');

const dataDir = path.join(process.cwd(), 'lib', 'data');
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.ts'));

// Recursively find all files in public/images/products
function getAllImages(dir, fileList = []) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            getAllImages(fullPath, fileList);
        } else if (/\.(jpg|jpeg|png|webp)$/i.test(file)) {
            fileList.push({
                name: file,
                fullPath: fullPath,
                relPath: '/' + path.relative(path.join(process.cwd(), 'public'), fullPath).replace(/\\/g, '/')
            });
        }
    });
    return fileList;
}

const allLocalImages = getAllImages(path.join(process.cwd(), 'public', 'images', 'products'));
const placeholder = '/images/fallback/opolia-placeholder.webp';

files.forEach(file => {
    let content = fs.readFileSync(path.join(dataDir, file), 'utf8');
    let changed = false;
    
    content = content.replace(/"image":\s*"(.*?)"/g, (match, imgPath) => {
        if (!imgPath.startsWith('/') || imgPath.startsWith('//')) return match;
        
        const fullImgPath = path.join(process.cwd(), 'public', imgPath);
        if (fs.existsSync(fullImgPath)) return match;
        
        // Image missing, try to find it by filename
        const fileName = path.basename(imgPath);
        const found = allLocalImages.find(img => img.name === fileName);
        
        if (found) {
            changed = true;
            console.log(`Fixed ${file}: ${imgPath} -> ${found.relPath}`);
            return `"image": "${found.relPath}"`;
        } else {
            // Not found by exact filename, try to find similar or use placeholder
            changed = true;
            console.log(`Warning: ${file}: ${imgPath} not found. Using placeholder.`);
            return `"image": "${placeholder}"`;
        }
    });
    
    if (changed) {
        fs.writeFileSync(path.join(dataDir, file), content);
    }
});

console.log('Finished fixing image paths in data files.');
