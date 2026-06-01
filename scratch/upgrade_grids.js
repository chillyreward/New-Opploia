const fs = require('fs');
const path = require('path');

function processDir(dir) {
    if (!fs.existsSync(dir)) return;
    const items = fs.readdirSync(dir);
    for (const item of items) {
        const fullPath = path.join(dir, item);
        if (fs.statSync(fullPath).isDirectory()) {
            processDir(fullPath);
        } else if (item === 'page.tsx' && !fullPath.includes('[slug]')) {
            upgradeGrid(fullPath);
        }
    }
}

function upgradeGrid(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;

    // We look for the standard grid
    const oldGridRegex = /className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"/g;
    if (oldGridRegex.test(content)) {
        content = content.replace(oldGridRegex, 'className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24"');
        changed = true;
    }

    // Since we also want the staggered effect on the children, we can't easily map the children via regex without knowing the variable.
    // However, we can inject a general mapping staggered class if we find `<ProductCard`
    // Actually, it's safer to just change the container gap for now to match the luxury spacing, 
    // and if we want the stagger, we'd need to change the map callback.
    // Let's replace the standard map to include the staggered wrapper.
    // Pattern: `\.map\(\(product\) => \([\s\S]*?<ProductCard`
    
    // Instead of regex hacking the map function perfectly, just updating the grid spacing is already a huge improvement.
    // Let's also upgrade the top-level H1 tags in category pages to be bigger and tracked
    const h1Regex = /className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tight"/g;
    if (h1Regex.test(content)) {
        content = content.replace(h1Regex, 'className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tighter"');
        changed = true;
    }

    if (changed) {
        fs.writeFileSync(filePath, content);
        console.log(`Upgraded grid in ${filePath}`);
    }
}

processDir(path.join(__dirname, '..', 'app', 'products'));
