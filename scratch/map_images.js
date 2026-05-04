const fs = require('fs');
const path = require('path');

const manifest = JSON.parse(fs.readFileSync('scratch/image_manifest.json', 'utf8'));
const dataDir = path.join(process.cwd(), 'lib', 'data');

const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.ts'));

files.forEach(file => {
    const filePath = path.join(dataDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Simple regex to find blocks that look like product objects
    // { ... "code": "...", ... "image": "...", ... }
    const productRegex = /\{[^}]*?\"code\":\s*\"([^\"]+)\"[^}]*?\"image\":\s*\"([^\"]+)\"[^}]*?\}/gs;
    
    let match;
    let updatedContent = content;
    let updateCount = 0;

    while ((match = productRegex.exec(content)) !== null) {
        const fullMatch = match[0];
        const code = match[1];
        const currentImage = match[2];
        
        // Only update if it's currently a placeholder or empty
        if (currentImage.includes('placeholder') || currentImage === '' || currentImage === '#') {
            // Find a matching image in manifest
            const foundImage = manifest.find(img => {
                const lowerName = img.name.toLowerCase();
                const lowerCode = code.toLowerCase();
                // Check if code is in filename or if filename is in code (sometimes codes are partial)
                return lowerName.includes(lowerCode) || lowerCode.includes(lowerName.split('.')[0].toLowerCase());
            });

            if (foundImage) {
                const newImagePath = '/' + foundImage.relPath;
                const newProductBlock = fullMatch.replace(/\"image\":\s*\"[^\"]+\"/, `\"image\": \"${newImagePath}\"`);
                updatedContent = updatedContent.replace(fullMatch, newProductBlock);
                updateCount++;
            }
        }
    }

    if (updateCount > 0) {
        fs.writeFileSync(filePath, updatedContent);
        console.log(`Updated ${updateCount} products in ${file}`);
    }
});
