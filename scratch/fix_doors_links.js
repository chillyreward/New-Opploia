const fs = require('fs');
const path = require('path');

const filePath = path.join(process.cwd(), 'app', 'products', 'doors-windows', 'page.tsx');
let content = fs.readFileSync(filePath, 'utf8');

content = content.replace(/id: "aluminum-doors-windows"/g, 'id: "aluminium-doors-windows"');
content = content.replace(/href: "\/products\/doors-windows\/aluminum-doors-windows"/g, 'href: "/products/doors-windows/aluminium-doors-windows"');
content = content.replace(/Aluminum Doors & Windows/g, 'Aluminium Doors & Windows');

fs.writeFileSync(filePath, content);
console.log('Updated doors-windows/page.tsx');
