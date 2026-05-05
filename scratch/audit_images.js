const fs = require('fs');
const path = require('path');

const dataDir = path.join(process.cwd(), 'lib', 'data');
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.ts'));

let missingImages = [];

files.forEach(file => {
    const content = fs.readFileSync(path.join(dataDir, file), 'utf8');
    // Simple regex to find image paths
    const imgRegex = /"image":\s*"(.*?)"/g;
    let match;
    while ((match = imgRegex.exec(content)) !== null) {
        const imgPath = match[1];
        if (imgPath.startsWith('/') && !imgPath.startsWith('//')) {
            const fullImgPath = path.join(process.cwd(), 'public', imgPath);
            if (!fs.existsSync(fullImgPath)) {
                missingImages.push({ file, imgPath });
            }
        }
    }
});

if (missingImages.length > 0) {
    console.log('Missing Images Found:');
    missingImages.forEach(m => console.log(`${m.file}: ${m.imgPath}`));
} else {
    console.log('All image paths in lib/data are valid.');
}
