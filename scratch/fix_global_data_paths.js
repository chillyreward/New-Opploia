const fs = require('fs');
const path = require('path');

const dataDir = path.join(process.cwd(), 'lib', 'data');
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.ts'));

const globalReplacements = [
    { from: /\/custom-bedroom-wardrobes\//g, to: '/custom-wardrobes/' },
    { from: /\/built-in-bedroom-wardrobes\//g, to: '/built-in-wardrobes/' },
    { from: /\/walk-in-closet\//g, to: '/walk-in-closets/' },
    { from: /\/hinged-door-bedroom-wardrobes\//g, to: '/hinged-door-wardrobes/' },
    { from: /\/sliding-door-bedroom-wardrobes\//g, to: '/sliding-door-wardrobes/' },
    { from: /\/aluminum-doors-windows\//g, to: '/aluminium-doors-windows/' },
    { from: /\/l-shape-kitchen\//g, to: '/l-shaped-kitchen/' },
    { from: /\/t-shape-kitchen\//g, to: '/t-shaped-kitchen/' },
    { from: /\/u-shape-kitchen\//g, to: '/u-shaped-kitchen/' },
    { from: /\/wall-mounted-floating-vanities\//g, to: '/wall-mounted-vanities/' }
];

files.forEach(file => {
    const filePath = path.join(dataDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;

    globalReplacements.forEach(r => {
        if (r.from.test(content)) {
            content = content.replace(r.from, r.to);
            changed = true;
        }
    });

    if (changed) {
        fs.writeFileSync(filePath, content);
        console.log(`Fixed paths in ${file}`);
    }
});
