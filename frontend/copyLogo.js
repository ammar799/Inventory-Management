import fs from 'fs';
import path from 'path';

const srcPath = 'C:\\Users\\harsh\\.gemini\\antigravity\\brain\\1b973039-f97a-47b5-9f61-d042e0893a4d\\new_omnipos_logo_1784887453749.jpg';
const destPath = 'x:\\Project 1 - Infotact\\Inventory-Management\\frontend\\public\\logo.jpg';

fs.copyFileSync(srcPath, destPath);
console.log('Logo copied successfully!');
