// Swaps 14 boards in each chapter for pictures and wiggly lines, sized like the boards they replace.
const fs=require('fs'),{S,make,bx}=require('./twist.js'),L=JSON.parse(fs.readFileSync(process.argv[2])),C=+process.argv[3];
const cells=l=>l.lines.reduce((s,x)=>s+x[2].length+1,0),names=Object.keys(S),PIC=[3,5,7,9,11,15,17,19,22,24],WIG=[6,10,18,20];
const order=names.concat(names,names);const out=[],st=[];
for(const n of[...PIC,...WIG].sort((a,b)=>a-b)){const i=C*25+n,old=L[i-1],k=PIC.indexOf(n),t=cells(old),name=k<0?'Wiggle':({77:0,71:'Balloon',75:'Hourglass'})[C*10+k]||order[C*10+k];
  const s=k<0?{f:()=>true,a:old.h/old.w}:S[name],r=make({...s,target:k<0?t:Math.max(t,105),maxW:Math.min(62,Math.round(Math.sqrt(t)*1.5)+6),maxH:Math.min(86,Math.round(Math.sqrt(t)*1.75)+8),seed:i*13+7,id:'L'+i,name,avg:Math.max(C<1?8.5:10.5,Math.min(17,t/(old.lines.length*1.1))),tries:t>1500?5:10});
  r.level.name=k<0?undefined:name;out.push(r.level);st.push(`${n}:${name} ${r.stat.size} ${t}>${r.stat.cells}c ${old.lines.length}>${r.stat.lines}L long${r.stat.long} w${r.stat.waves} f${r.stat.free} s${r.stat.short}`)}
fs.writeFileSync(`pic${C}.json`,JSON.stringify(out));console.log('ch',C+1,'\n  '+st.join('\n  '));
