import fs from 'fs';
import path from 'path';

function walkSync(dir, filelist = []) {
  fs.readdirSync(dir).forEach(file => {
    const dirFile = path.join(dir, file);
    if (fs.statSync(dirFile).isDirectory()) {
      filelist = walkSync(dirFile, filelist);
    } else {
      filelist.push(dirFile);
    }
  });
  return filelist;
}

const files = walkSync('src/app').concat(walkSync('src/components')).filter(f => f.endsWith('.tsx'));

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;

  // Enhance background button contrast (white text on a colored bg needs 4.5:1 ratio)
  // Blue-500/600 and Green-500/600 fail this test. They need to be 700.
  content = content.replace(/\bbg-blue-500\b/g, 'bg-blue-700');
  content = content.replace(/\bbg-blue-600\b/g, 'bg-blue-700');
  content = content.replace(/\bbg-green-500\b/g, 'bg-green-700');
  content = content.replace(/\bbg-green-600\b/g, 'bg-green-700');

  // Fix yellow text. text-yellow-500/600 fail on white background.
  content = content.replace(/\btext-yellow-600\b/g, 'text-yellow-800');
  content = content.replace(/\btext-yellow-500\b/g, 'text-yellow-800');

  // Push blue text slightly darker to ensure passing
  content = content.replace(/\btext-blue-500\b/g, 'text-blue-700');
  content = content.replace(/\btext-blue-600\b/g, 'text-blue-700');

  // Push hover states up to match the darker base states
  content = content.replace(/\bhover:bg-blue-400\b/g, 'hover:bg-blue-800');
  content = content.replace(/\bhover:bg-blue-500\b/g, 'hover:bg-blue-800');
  content = content.replace(/\bhover:bg-blue-600\b/g, 'hover:bg-blue-800');
  content = content.replace(/\bhover:bg-blue-700\b/g, 'hover:bg-blue-800');

  content = content.replace(/\bhover:bg-green-500\b/g, 'hover:bg-green-800');
  content = content.replace(/\bhover:bg-green-600\b/g, 'hover:bg-green-800');
  content = content.replace(/\bhover:bg-green-700\b/g, 'hover:bg-green-800');
  
  content = content.replace(/\bhover:text-blue-600\b/g, 'hover:text-blue-800');

  if (content !== originalContent) {
    fs.writeFileSync(file, content);
    console.log(`Updated more contrast classes in ${file}`);
  }
});

console.log('Extra contrast updates complete.');
