const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'lib', 'data');

function cleanDataFiles() {
  const files = fs.readdirSync(dataDir).filter(f => f.endsWith('-data.ts') || f === 'kitchen.ts' || f === 'product.ts');
  
  let totalRemoved = 0;

  files.forEach(file => {
    const filePath = path.join(dataDir, file);
    let content = fs.readFileSync(filePath, 'utf-8');
    
    const initialLength = content.length;

    // We'll iterate through the string and find objects that start with `{` and track braces
    let newContent = '';
    let i = 0;
    let braceCount = 0;
    let inObject = false;
    let currentObject = '';
    let removedCount = 0;

    // We only want to process objects that are elements of arrays, but for simplicity,
    // if an object contains the fallback image, we drop it entirely.
    // However, if the object is inside another object, we might break things.
    // Actually, fallback images only appear as values of "image" keys.
    // Let's find the start of the array `[` and parse elements until `]` ?
    // In our files, products are usually in an array: `export const X: Product[] = [`
    
    // Simpler: find the fallback strings and delete the object containing it by expanding outwards to matching braces.
    const fallbackRegex = /"image":\s*"(?:\/images\/fallback\/opolia-placeholder\.webp|\/images\/products\/bathroom\/luxury-vanity-fallback\.png)"/g;
    const fallbackRegex2 = /image:\s*"(?:\/images\/fallback\/opolia-placeholder\.webp|\/images\/products\/bathroom\/luxury-vanity-fallback\.png)"/g;
    
    let match;
    let indicesToRemove = [];
    
    // Helper to find object boundaries around a given index
    function findObjectBoundaries(index) {
        let start = index;
        let openBraces = 1;
        // Search backwards for the start of the object
        while (start >= 0) {
            if (content[start] === '}') openBraces++;
            if (content[start] === '{') {
                openBraces--;
                if (openBraces === 0) break;
            }
            start--;
        }
        
        let end = index;
        openBraces = 1;
        // Search forwards for the end of the object
        while (end < content.length) {
            if (content[end] === '{') openBraces++;
            if (content[end] === '}') {
                openBraces--;
                if (openBraces === 0) break;
            }
            end++;
        }
        
        return { start, end };
    }

    // Find all matches
    const allMatches = [...content.matchAll(fallbackRegex), ...content.matchAll(fallbackRegex2)];
    
    if (allMatches.length > 0) {
        // Collect boundaries
        let boundaries = [];
        for (const m of allMatches) {
            boundaries.push(findObjectBoundaries(m.index));
        }
        
        // Sort by start index in reverse order so we can delete from end to start without messing up indices
        boundaries.sort((a, b) => b.start - a.start);
        
        // Filter out overlaps (if an object contains multiple fallbacks, which shouldn't happen but just in case)
        let uniqueBoundaries = [];
        for (let b of boundaries) {
            if (uniqueBoundaries.length === 0 || b.end < uniqueBoundaries[uniqueBoundaries.length - 1].start) {
                uniqueBoundaries.push(b);
            }
        }
        
        for (let b of uniqueBoundaries) {
            // Also remove the trailing comma if it exists
            let removeEnd = b.end + 1;
            while (removeEnd < content.length && (content[removeEnd] === ' ' || content[removeEnd] === '\t' || content[removeEnd] === '\r' || content[removeEnd] === '\n')) {
                removeEnd++;
            }
            if (content[removeEnd] === ',') {
                removeEnd++;
            }
            
            content = content.slice(0, b.start) + content.slice(removeEnd);
            removedCount++;
            totalRemoved++;
        }
    }

    if (removedCount > 0) {
        fs.writeFileSync(filePath, content, 'utf-8');
        console.log(`Cleaned ${file}: Removed ${removedCount} products.`);
    }
  });

  console.log(`\nTotal products removed: ${totalRemoved}`);
}

cleanDataFiles();
