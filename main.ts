import { mkdirSync, writeFileSync } from "node:fs";

// Entry text: a complete Node program (main.mjs) for CSV dedupe.
// Correctness: header printed once, unchanged and never treated as
// data; exact duplicate data rows removed, first occurrence and
// original order kept; rows compared as whole lines; a single
// trailing empty line ignored; every output line ends in "\n".
// Speed: the file is read once, split once, scanned in a single
// pass with one Set lookup per row, and joined once at the end --
// no regex, no per-row concatenation, no dependencies.
const program = `import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
mkdirSync('/output',{recursive:true});
for(const f of readdirSync('/input')){
 if(!f.endsWith('.in'))continue;
 const lines=readFileSync('/input/'+f,'utf8').split('\\n');
 if(lines.at(-1)==='')lines.pop(); // one trailing empty line
 const seen=new Set(),out=[];
 lines.forEach((raw,i)=>{
  const row=raw.endsWith('\\r')?raw.slice(0,-1):raw;
  if(i===0)out.push(row); // header, once, unchanged
  else if(!seen.has(row)){seen.add(row);out.push(row);}
 });
 writeFileSync('/output/'+f.slice(0,-3)+'.out',
  out.length?out.join('\\n')+'\\n':'');
}
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
console.log(program.length, "chars");
