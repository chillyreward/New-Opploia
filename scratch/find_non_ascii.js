const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (/[^\x00-\x7F]/.test(file)) {
            results.push(fullPath);
        }
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(fullPath));
        }
    });
    return results;
}

const imagesDir = path.join(process.cwd(), 'public', 'images');
const nonAsciiFiles = walk(imagesDir);
console.log(JSON.stringify(nonAsciiFiles, null, 2));
