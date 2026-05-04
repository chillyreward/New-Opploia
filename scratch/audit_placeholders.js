const fs = require('fs');
const path = require('path');

const dataDir = path.join(process.cwd(), 'lib', 'data');
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.ts'));

let total = 0;
let placeholders = 0;
let details = [];

files.forEach(file => {
    const content = fs.readFileSync(path.join(dataDir, file), 'utf8');
    const productRegex = /\"image\":\s*\"([^\"]+)\"/g;
    let match;
    let filePlaceholders = 0;
    while ((match = productRegex.exec(content)) !== null) {
        total++;
        if (match[1].includes('placeholder') || match[1] === '' || match[1] === '#') {
            placeholders++;
            filePlaceholders++;
        }
    }
    if (filePlaceholders > 0) {
        console.log(`${file}: ${filePlaceholders} placeholders`);
    }
});

console.log(`Total images: ${total}`);
console.log(`Placeholders: ${placeholders}`);
