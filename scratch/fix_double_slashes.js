const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'lib', 'data', 'image-maps');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.ts'));

files.forEach(file => {
    const p = path.join(dir, file);
    let content = fs.readFileSync(p, 'utf8');
    if (content.includes('//images/')) {
        content = content.replace(/\/\/images\//g, '/images/');
        fs.writeFileSync(p, content);
        console.log(`Fixed double slashes in ${file}`);
    }
});
