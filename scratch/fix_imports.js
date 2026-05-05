const fs = require('fs');
const path = require('path');

const dataDir = path.join(process.cwd(), 'lib', 'data');
const dataFiles = fs.readdirSync(dataDir).filter(f => f.endsWith('.ts')).map(f => f.replace('.ts', ''));

function processDir(dir) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            processDir(fullPath);
        } else if (file === 'page.tsx' || file.endsWith('.tsx') || file.endsWith('.ts')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let changed = false;
            
            // Match imports like "@/lib/data/..."
            const importRegex = /import\s+.*\s+from\s+"@\/lib\/data\/(.*)"/g;
            let match;
            while ((match = importRegex.exec(content)) !== null) {
                const importPath = match[1];
                if (!dataFiles.includes(importPath)) {
                    // Try to find the correct file
                    // e.g. walk-in-closets-data -> walk-in-closet-data
                    const singularPath = importPath.replace(/s-data$/, '-data');
                    if (dataFiles.includes(singularPath)) {
                        content = content.replace(`"@/lib/data/${importPath}"`, `"@/lib/data/${singularPath}"`);
                        changed = true;
                        console.log(`Fixed import in ${fullPath}: ${importPath} -> ${singularPath}`);
                    }
                    
                    // Also handle l-shaped-kitchen-data -> l-shape-kitchen-data
                    const cleanPath = importPath.replace('-shaped-', '-shape-');
                    if (dataFiles.includes(cleanPath)) {
                        content = content.replace(`"@/lib/data/${importPath}"`, `"@/lib/data/${cleanPath}"`);
                        changed = true;
                        console.log(`Fixed import in ${fullPath}: ${importPath} -> ${cleanPath}`);
                    }
                }
            }
            
            if (changed) {
                fs.writeFileSync(fullPath, content);
            }
        }
    });
}

processDir(path.join(process.cwd(), 'app'));
processDir(path.join(process.cwd(), 'lib'));
console.log('Finished auditing imports.');
