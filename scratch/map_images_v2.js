const fs = require('fs');
const path = require('path');

const manifest = JSON.parse(fs.readFileSync('scratch/image_manifest.json', 'utf8'));
const dataDir = path.join(process.cwd(), 'lib', 'data');

const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.ts'));

function slugify(text) {
    return text.toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

files.forEach(file => {
    const filePath = path.join(dataDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Find blocks that look like product objects
    const productRegex = /\{[^}]*?\"name\":\s*\"([^\"]+)\"[^}]*?\"code\":\s*\"([^\"]+)\"[^}]*?\"image\":\s*\"([^\"]+)\"[^}]*?\}/gs;
    
    let match;
    let updatedContent = content;
    let updateCount = 0;

    // Reset currentImage if it's already a wrong match (like /images/products/home-solutions/1.webp)
    // Actually let's just re-map everything if it doesn't look like a solid match.
    
    while ((match = productRegex.exec(content)) !== null) {
        const fullMatch = match[0];
        const name = match[1];
        const code = match[2];
        const currentImage = match[3];
        
        const lowerCode = code.toLowerCase().trim();
        const slugName = slugify(name);

        let foundImage = null;

        // 1. Try matching by code in filename (strict)
        // Look for code surrounded by non-alphanumeric or start/end of filename
        foundImage = manifest.find(img => {
            const fileName = img.name.toLowerCase();
            const regex = new RegExp('(^|[^a-z0-9])' + lowerCode.replace(/-/g, '\\-') + '($|[^a-z0-9])', 'i');
            return regex.test(fileName);
        });

        // 2. Try matching by name slug
        if (!foundImage) {
            foundImage = manifest.find(img => {
                const fileName = img.name.toLowerCase();
                return fileName.includes(slugName);
            });
        }

        // 3. Try partial name match (longer words)
        if (!foundImage) {
            const words = slugName.split('-').filter(w => w.length > 4);
            if (words.length > 2) {
                foundImage = manifest.find(img => {
                    const fileName = img.name.toLowerCase();
                    return words.every(w => fileName.includes(w));
                });
            }
        }

        if (foundImage) {
            const newImagePath = '/' + foundImage.relPath;
            if (newImagePath !== currentImage) {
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
