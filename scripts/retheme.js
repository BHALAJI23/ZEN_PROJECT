const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.jsx') || file.endsWith('.css') || file.endsWith('.html')) {
      results.push(file);
    }
  });
  return results;
}

const files = walk('d:/ZEN/frontend/src');
files.push('d:/ZEN/frontend/index.html');

files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  let original = content;
  
  // Base background shifts
  content = content.replace(/bg-\[\#FDFDFD\]/g, 'bg-[#FFFCF9]');
  content = content.replace(/bg-\[\#F7F8FA\]/g, 'bg-[#FFF9F2]');
  
  // Whites to warm creamy white
  content = content.replace(/bg-white/g, 'bg-[#FFFCF9]');
  
  // Grays to Stones (warmer neutrals)
  content = content.replace(/gray-/g, 'stone-');
  content = content.replace(/bg-stone-50/g, 'bg-[#FFF9F2]');
  
  // Indigo (previous primary) to Rose (new primary)
  content = content.replace(/indigo-/g, 'rose-');
  
  // Creative Gradients for Main Action Elements
  // Buttons
  content = content.replace(/bg-rose-600 hover:bg-rose-700/g, 'bg-gradient-to-r from-rose-500 to-orange-400 hover:from-rose-600 hover:to-orange-500 border-0');
  
  // Icons/Highlights that were light rose backgrounds
  content = content.replace(/bg-rose-50/g, 'bg-rose-50/50');
  
  if (content !== original) {
    fs.writeFileSync(f, content);
    console.log('Updated', f);
  }
});
