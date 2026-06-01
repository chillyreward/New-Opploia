const fs = require('fs');
const path = require('path');

function processDir(dir) {
    if (!fs.existsSync(dir)) return;
    const items = fs.readdirSync(dir);
    for (const item of items) {
        const fullPath = path.join(dir, item);
        if (fs.statSync(fullPath).isDirectory()) {
            processDir(fullPath);
        } else if (item === 'page.tsx' && fullPath.includes('[slug]')) {
            upgradePDP(fullPath);
        }
    }
}

function upgradePDP(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;

    // Upgrade Title Size
    if (content.includes('text-4xl md:text-5xl text-oppolia-primary mb-10 leading-tight')) {
        content = content.replace('text-4xl md:text-5xl text-oppolia-primary mb-10 leading-tight', 'text-5xl md:text-6xl text-oppolia-primary mb-10 leading-tight tracking-tight');
        changed = true;
    }

    // Upgrade Image Container
    if (content.includes('shadow-2xl group')) {
        content = content.replace('shadow-2xl group', 'shadow-[0_20px_50px_rgba(0,0,0,0.1)] group');
        changed = true;
    }

    // Upgrade Buttons
    const btnRegex = /className="w-full py-8 text-xs tracking-\[0\.3em\] uppercase bg-oppolia-primary text-white hover:bg-oppolia-accent transition-all duration-500 shadow-lg hover:shadow-oppolia-accent\/20"/g;
    if (btnRegex.test(content)) {
        content = content.replace(btnRegex, 'className="w-full py-6 text-[11px] font-semibold tracking-[0.3em] uppercase bg-oppolia-primary text-white hover:bg-oppolia-accent hover:-translate-y-1 transition-all duration-500 shadow-lg hover:shadow-oppolia-accent/30"');
        changed = true;
    }

    // Add cinematic intro fade to the main content div
    const gridRegex = /grid grid-cols-1 lg:grid-cols-12 gap-16 pb-32"/;
    if (gridRegex.test(content)) {
        content = content.replace(gridRegex, 'grid grid-cols-1 lg:grid-cols-12 gap-16 pb-32 animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out"');
        changed = true;
    }

    if (changed) {
        fs.writeFileSync(filePath, content);
        console.log(`Upgraded ${filePath}`);
    }
}

processDir(path.join(__dirname, '..', 'app', 'products'));
