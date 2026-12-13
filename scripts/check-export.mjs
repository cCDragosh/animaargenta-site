import {readdirSync,readFileSync,existsSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
const root=resolve('dist');
const errors=[];
function walk(dir){
 for(const entry of readdirSync(dir,{withFileTypes:true})){
  const file=join(dir,entry.name);
  if(entry.isDirectory()){walk(file);continue}
  if(!file.endsWith('.html'))continue;
  const html=readFileSync(file,'utf8');
  for(const [,url] of html.matchAll(/(?:src|href)=["']([^"']+)["']/g)){
   if(/^[a-z][a-z\d+.-]*:|^#|^\/\//i.test(url))continue;
   const path=url.split(/[?#]/)[0];
   if(!path)continue;
   const target=resolve(path.startsWith('/')?root:dirname(file),path.replace(/^\//,''));
   if(!existsSync(target))errors.push(`${file}: ${url}`);
  }
 }
}
walk(root);
if(errors.length){console.error(`Export contains broken local links:\n${errors.join('\n')}`);process.exit(1)}
console.log('Export verified: all static local links and media exist.');
