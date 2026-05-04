const fs = require('fs');
const path = require('path');

const dataDir = path.join(process.cwd(), 'lib', 'data');
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.ts'));

let brokenPaths = [];

files.forEach(file => {
    const filePath = path.join(dataDir, file);
    const content = fs.readFileSync(filePath, 'utf8');
    
    // Simple regex to find image paths
    const imgRegex = /"image":\s*"([^"]+)"/g;
    let match;
    while ((match = imgRegex.exec(content)) !== null) {
        const imgPath = match[1];
        if (imgPath.startsWith('/images/')) {
            const fullImgPath = path.join(process.cwd(), 'public', imgPath);
            if (!fs.existsSync(fullImgPath)) {
                brokenPaths.push({ file, path: imgPath });
            }
        }
    }
});

if (brokenPaths.length > 0) {
    console.log('Found broken image paths:');
    brokenPaths.forEach(p => console.log(`${p.file}: ${p.path}`));
} else {
    console.log('No broken image paths found in data files.');
}
