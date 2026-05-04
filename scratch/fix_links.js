const fs = require('fs');
const path = require('path');

const replacements = [
    { from: /\/products\/bedroom-wardrobes(?!\w)/g, to: '/products/bedroom-wardrobes' },
    { from: /\/products\/home-solutions(?!\w)/g, to: '/products/home-solutions' },
    { from: /\/products\/home-solutions(?!\w)/g, to: '/products/home-solutions' },
    { from: /\/products\/doors-windows(?!\w)/g, to: '/products/doors-windows' }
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
                    console.log(`Updated links in: ${fullPath}`);
                }
            }
        }
    });
}

walk(process.cwd());
