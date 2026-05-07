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

  // Enhance contrast to fix a11y ratio errors (Lighthouse/accessibility issues)
  // Grays
  content = content.replace(/\btext-gray-400\b/g, 'text-gray-600');
  content = content.replace(/\btext-gray-500\b/g, 'text-gray-700');
  
  // Other potential contrast issues on white backgrounds
  content = content.replace(/\bgray-100\b/g, 'gray-200'); // sometimes bg-gray-100 placeholder text has contrast issues
  
  // Update secondary text
  content = content.replace(/\btext-blue-400\b/g, 'text-blue-700');
  content = content.replace(/\btext-green-400\b/g, 'text-green-700');
  content = content.replace(/\btext-green-500\b/g, 'text-green-700');
  content = content.replace(/\btext-yellow-400\b/g, 'text-yellow-700');
  content = content.replace(/\btext-yellow-500\b/g, 'text-yellow-700');
  content = content.replace(/\btext-pink-400\b/g, 'text-pink-700');
  content = content.replace(/\btext-red-400\b/g, 'text-red-700');
  content = content.replace(/\btext-red-500\b/g, 'text-red-700');
  content = content.replace(/\btext-orange-400\b/g, 'text-orange-700');
  content = content.replace(/\btext-orange-500\b/g, 'text-orange-700');
  content = content.replace(/\btext-purple-400\b/g, 'text-purple-700');
  content = content.replace(/\btext-purple-500\b/g, 'text-purple-700');
  
  // Make borders slightly more visible
  content = content.replace(/\bborder-gray-100\b/g, 'border-gray-300');
  content = content.replace(/\bborder-gray-200\b/g, 'border-gray-300');

  if (content !== originalContent) {
    fs.writeFileSync(file, content);
    console.log(`Updated contrast classes in ${file}`);
  }
});

console.log('Contrast updates complete.');
