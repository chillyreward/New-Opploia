const fs = require('fs');
const path = require('path');

const replacements = [
    { from: /custom-bedroom-wardrobes/g, to: 'custom-wardrobes' },
    { from: /built-in-bedroom-wardrobes/g, to: 'built-in-wardrobes' },
    { from: /hinged-door-bedroom-wardrobes/g, to: 'hinged-door-wardrobes' },
    { from: /sliding-door-bedroom-wardrobes/g, to: 'sliding-door-wardrobes' },
    { from: /aluminum-doors-and-windows/g, to: 'aluminium-doors-windows' },
    { from: /aluminum-doors-windows/g, to: 'aluminium-doors-windows' },
    { from: /walk-in-closet/g, to: 'walk-in-closets' },
    { from: /l-shape-kitchen/g, to: 'l-shaped-kitchen' },
    { from: /t-shape-kitchen/g, to: 't-shaped-kitchen' },
    { from: /u-shape-kitchen/g, to: 'u-shaped-kitchen' }
];

function processDir(dir) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            processDir(fullPath);
        } else if (file === 'page.tsx') {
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
                console.log(`Updated ${fullPath}`);
            }
        }
    });
}

processDir(path.join(process.cwd(), 'app', 'products'));
console.log('Finished updating all page.tsx files in app/products');
