const fs = require('fs');
const path = require('path');

const replacements = [
    { from: /@\/lib\/data\/custom-wardrobes-data/g, to: '@/lib/data/custom-bedroom-wardrobes-data' },
    { from: /@\/lib\/data\/built-in-wardrobes-data/g, to: '@/lib/data/built-in-bedroom-wardrobes-data' },
    { from: /@\/lib\/data\/hinged-door-wardrobes-data/g, to: '@/lib/data/hinged-door-bedroom-wardrobes-data' },
    { from: /@\/lib\/data\/sliding-door-wardrobes-data/g, to: '@/lib/data/sliding-door-bedroom-wardrobes-data' }
];

function processDir(dir) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            processDir(fullPath);
        } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let changed = false;
            replacements.forEach(r => {
                if (r.from.test(content)) {
                    content = content.replace(r.from, r.to);
                    changed = true;
                }
            });
            if (changed) {
                fs.writeFileSync(fullPath, content);
                console.log(`Fixed imports in ${fullPath}`);
            }
        }
    });
}

processDir(path.join(process.cwd(), 'app'));
processDir(path.join(process.cwd(), 'lib'));
console.log('Finished fixing wardrobe data imports.');
