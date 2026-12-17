import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `// main.mjs: one pass, one Set lookup/row; whole lines, so quoted
// commas/escapes need no parsing and are never mangled.
import {readdirSync,readFileSync,writeFileSync} from 'node:fs';
const file=readdirSync('/input').find(f=>f.endsWith('.in'));
const text=readFileSync('/input/'+file,'utf8'),seen=new Set(),kept=[];
let start=0;
while(start<text.length){
  let end=text.indexOf('\\n',start);
  if(end<0)end=text.length; // last row may lack newline
  const row=text.slice(start,end),size=seen.size;
  seen.add(row); // first sight only: header prints once
  if(seen.size!==size)kept.push(row);
  start=end+1; // trailing newline: no phantom row
}
writeFileSync('/output/'+file.slice(0,-3)+'.out',kept.length?kept.join('\\n')+'\\n':'');
`;

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry);
console.log(entry.length);
