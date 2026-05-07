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

const files = walkSync('src/app/blog').filter(f => f.endsWith('page.tsx') && f !== 'src\\app\\blog\\page.tsx' && f !== 'src/app/blog/page.tsx');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  // If we already have the back button logic, skip
  if (content.includes('← Back to Blog')) {
    console.log(`Already has back button: ${file}`);
    return;
  }

  // Many old ones don't even have <nav />, they just start after <article...
  // Some have <nav className="mb-6 text-sm">
  
  const backButtonHTML = `      <div className="mb-6">
        <Link href="/blog" className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center transition-colors">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back to Blogs
        </Link>
      </div>\n`;

  if (content.includes('<nav className="mb-6 text-sm">')) {
    content = content.replace(/<nav className="mb-6 text-sm">([\s\S]*?)<\/nav>/, backButtonHTML);
  } else if (content.includes('<article className="prose prose-blue max-w-none">')) {
    content = content.replace('<article className="prose prose-blue max-w-none">', `<article className="prose prose-blue max-w-none px-4 sm:px-0">\n${backButtonHTML}`);
  }

  // Also ensure global overflow-x-hidden is properly set on article to prevent mobile scrolling breaks
  content = content.replace(/<article className="prose prose-blue max-w-none">/g, '<article className="prose prose-blue max-w-none overflow-hidden sm:overflow-visible">');

  fs.writeFileSync(file, content);
  console.log(`Updated back button in ${file}`);
});
