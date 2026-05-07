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

  // Enhance orange button contrast (white text on a colored bg needs 4.5:1 ratio)
  content = content.replace(/\bbg-orange-500\b/g, 'bg-orange-700');
  content = content.replace(/\bbg-orange-600\b/g, 'bg-orange-700');

  // Push hover states up to match the darker base states
  content = content.replace(/\bhover:bg-orange-600\b/g, 'hover:bg-orange-800');
  content = content.replace(/\bhover:bg-orange-500\b/g, 'hover:bg-orange-800');
  content = content.replace(/\bhover:bg-orange-700\b/g, 'hover:bg-orange-800');


  if (content !== originalContent) {
    fs.writeFileSync(file, content);
    console.log(`Updated orange contrast classes in ${file}`);
  }
});

console.log('Orange contrast updates complete.');
