const fs = require('fs');
const path = require('path');

const replacements = [
    { from: /home-solutions/g, to: 'home-solutions' },
    { from: /home-solutions/g, to: 'home-solutions' },
    { from: /doors-windows/g, to: 'doors-windows' },
    { from: /bedroom-wardrobes/g, to: 'bedroom-wardrobes' }
];

// Special care for 'bedroom-wardrobes' as it might be part of other words or variable names
// But for this project, the user specifically wants 'bedroom-wardrobes' everywhere.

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
                    console.log(`Updated content in: ${fullPath}`);
                }
            }
        }
    });
}

walk(process.cwd());
