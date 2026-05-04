const fs = require('fs');
const path = require('path');

const replacements = [
    { from: /wardrobeSubcategories/g, to: 'wardrobeSubcategories' },
    { from: /wardrobeImages/g, to: 'wardrobeImages' },
    { from: /wardrobeProducts/g, to: 'wardrobeProducts' }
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
            if (/\.(ts|tsx|js|jsx)$/i.test(file)) {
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
                    console.log(`Fixed variable naming in: ${fullPath}`);
                }
            }
        }
    });
}

walk(process.cwd());
