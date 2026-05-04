const fs = require('fs');
const path = require('path');

const renameMap = {
    '瑾·希-1.webp': 'bathroom-vanity-jin-xi-01.webp',
    '瑾·羽1-2.webp': 'bathroom-vanity-jin-yu-01-02.webp',
    '瑾·羽1.webp': 'bathroom-vanity-jin-yu-01.webp',
    '素·悦BLWY24001-1.webp': 'bathroom-vanity-su-yue-blwy24001-01.webp',
    '素·绯BLWY24002-1.webp': 'bathroom-vanity-su-fei-blwy24002-01.webp',
    '素·辰-1.webp': 'bathroom-vanity-su-chen-01.webp'
};

const targetDir = path.join(process.cwd(), 'public', 'images', 'products', 'bathroom', 'wall-mounted-floating-vanities');

Object.entries(renameMap).forEach(([oldName, newName]) => {
    const oldPath = path.join(targetDir, oldName);
    const newPath = path.join(targetDir, newName);
    if (fs.existsSync(oldPath)) {
        fs.renameSync(oldPath, newPath);
        console.log(`Renamed: ${oldName} -> ${newName}`);
    } else {
        console.log(`Not found: ${oldName}`);
    }
});
