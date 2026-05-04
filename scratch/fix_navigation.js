const fs = require('fs');
const path = require('path');

const filePath = path.join(process.cwd(), 'lib', 'navigation.ts');
let content = fs.readFileSync(filePath, 'utf8');

content = content.replace(/\/aluminum-doors-windows\//g, '/aluminium-doors-windows/');
content = content.replace(/\/walk-in-closet\//g, '/walk-in-closets/');
content = content.replace(/\/wall-mounted-floating-vanities\//g, '/wall-mounted-vanities/');
content = content.replace(/Modern-Minimalist-L-Shaped-Fabric-Sofa-Design-1\.jpg/g, 'Modern-Style-Living-Room-3-1-2.jpg');

fs.writeFileSync(filePath, content);
console.log('Updated navigation.ts');
