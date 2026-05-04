const fs = require('fs');
const path = require('path');

const replacements = [
    { from: /\/images\/products\/bedroom-wardrobes\//g, to: '/images/products/bedroom-wardrobes/' },
    { from: /\/images\/products\/home-solutions\//g, to: '/images/products/home-solutions/' }
];

function walk(dir) {
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat && stat.isDirectory()) {
            if (file !== 'node_modules' && file !== '.next' && file !== '.git') {
                walk(fullPath);
            }
        } else {
            if (/\.(ts|tsx|js|jsx|css|json|md)$/i.test(file)) {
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
                    console.log(`Updated image paths in: ${fullPath}`);
                }
            }
        }
    });
}

walk(process.cwd());
