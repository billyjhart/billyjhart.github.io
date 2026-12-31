// Arrow Escape level baker. 100% filled boards, proven solvable.
// Idea: slice the shape into winding paths, then peel. A path may leave by either
// end; whichever is clear becomes its arrowhead. If the peel sticks, re-slice only
// the cells still left (those already out never depended on how the rest is cut).
const fs=require('fs');
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const inPoly=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[d,e]=p[j];if((b>y)!=(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
function slice(R,W,H,o,r){
  const paths=new Map(),own=new Map();let id=0;
  // patches of preferred direction give the parallel hairpin texture
  const seeds=Array.from({length:Math.max(2,Math.round(W*H/o.patch))},()=>[r()*W,r()*H,r()<.5]);
  const horiz=c=>{const x=c%W,y=c/W|0;let b=1e9,v;for(const s of seeds){const d=(s[0]-x)**2+(s[1]-y)**2;if(d<b){b=d;v=s[2]}}return v};
  for(const c of R){paths.set(id,[c]);own.set(c,id++)}
  const E=[];
  for(const c of R){const h=horiz(c);
    if(c%W<W-1&&R.has(c+1))E.push([r()+(h?0:o.band),c,c+1]);
    if(R.has(c+W))E.push([r()+(h?o.band:0),c,c+W])}
  E.sort((a,b)=>a[0]-b[0]);
  const put=(k,p)=>{paths.set(k,p);for(const c of p)own.set(c,k)};
  for(const[,a,b]of E){const i=own.get(a),j=own.get(b);if(i===j)continue;
    let p=paths.get(i),q=paths.get(j);if(p.length+q.length>o.max)continue;
    if(p[p.length-1]!==a){if(p[0]!==a)continue;p=p.slice().reverse()}
    if(q[0]!==b){if(q[q.length-1]!==b)continue;q=q.slice().reverse()}
    paths.delete(j);put(i,p.concat(q))}
  const nb=c=>[c%W?c-1:-1,c%W<W-1?c+1:-1,c-W,c+W].filter(n=>R.has(n));
  for(let pass=0;pass<30;pass++){let ch=0;
    for(const[k,p0]of[...paths]){const p=paths.get(k);if(!p||p.length>=o.min)continue;
      let done=false;
      for(const e of[p[0],p[p.length-1]]){if(done)break;
        for(const n of nb(e).sort(()=>r()-.5)){const j=own.get(n);if(j===k)continue;
          const q=paths.get(j),i=q.indexOf(n),me=p[0]===e?p:p.slice().reverse();
          const A=q.slice(0,i+1),B=q.slice(i+1),C=q.slice(0,i),D=q.slice(i);
          const opts=[[A.concat(me),B],[D.slice().reverse().concat(me),C]].filter(z=>z[1].length===0||z[1].length>=o.min||(pass>8&&z[1].length>p.length)||(pass>4&&r()<.3));
          if(!opts.length)continue;
          const z=opts[r()*opts.length|0];paths.delete(k);paths.delete(j);put(id++,z[0]);if(z[1].length)put(id++,z[1]);done=true;ch++;break}}}
    if(!ch)break}
  return[...paths.values()]}
const ray=(p,W,H)=>{const h=p[p.length-1],g=p[p.length-2],d=h-g,out=[];let x=h%W,y=h/W|0;const dx=Math.abs(d)===1?d:0,dy=dx?0:Math.sign(d);
  for(x+=dx,y+=dy;x>=0&&y>=0&&x<W&&y<H;x+=dx,y+=dy)out.push(y*W+x);return out};
function build(R0,W,H,o,r){
  const R=new Set(R0),out=[];let stuck=0,cut=slice(R,W,H,o,r);
  while(R.size){
    let moved=false;const rest=[];
    for(const p of cut.sort(()=>r()-.5)){
      let ok=null;if(p.length>1)for(const q of r()<.5?[p,p.slice().reverse()]:[p.slice().reverse(),p])if(ray(q,W,H).every(c=>!R.has(c))){ok=q;break}
      if(ok){out.push(ok);for(const c of ok)R.delete(c);moved=true}else rest.push(p)}
    cut=rest;
    if(!moved){if(++stuck>60)return null;cut=slice(R,W,H,o,r)}}
  return out}
// peel in waves; null if unsolvable
function waves(L,W,H,rays){
  const own=new Map();L.forEach((p,i)=>p.forEach(c=>own.set(c,i)));
  let left=new Set(L.keys()),w=[];
  while(left.size){const f=[...left].filter(i=>rays[i].every(c=>!own.has(c)));if(!f.length)return null;
    w.push(f.length);for(const i of f){left.delete(i);for(const c of L[i])own.delete(c)}}
  return w}
const score=w=>w.length*2-w[0]*1.2;
// Each line depends on the lines sitting on its exit path. Working on that graph, not the
// grid, makes thousands of arrow flips cheap, so big boards can be made properly tangled.
function harden(L,W,H,n,r){
  const own=new Map();L.forEach((p,i)=>p.forEach(c=>own.set(c,i)));const N=L.length;
  const dep=(p,i)=>{const s=new Set();for(const c of ray(p,W,H)){const o=own.get(c);if(o===i)return null;if(o!==undefined)s.add(o)}return[...s]};
  const alt=L.map((p,i)=>[dep(p,i),dep(p.slice().reverse(),i)]),side=new Uint8Array(N);
  const run=()=>{const need=new Int32Array(N),lev=new Int32Array(N),back=Array.from({length:N},()=>[]),q=[];
    for(let i=0;i<N;i++){const d=alt[i][side[i]];need[i]=d.length;for(const o of d)back[o].push(i);if(!d.length)q.push(i)}
    const w=[];for(let k=0;k<q.length;k++){const i=q[k];w[lev[i]]=(w[lev[i]]||0)+1;for(const j of back[i]){lev[j]=Math.max(lev[j],lev[i]+1);if(!--need[j])q.push(j)}}
    return q.length===N?w:null};
  const val=w=>w.length*2-w[0]*1.2-w.reduce((a,x)=>a+x*x,0)/N*1.5;
  let w=run(),s=val(w);
  for(let k=0;k<n;k++){const i=r()*N|0;if(!alt[i][1-side[i]])continue;side[i]^=1;const v=run();if(v&&val(v)>=s){s=val(v);w=v}else side[i]^=1}
  for(let i=0;i<N;i++)if(side[i])L[i]=L[i].slice().reverse();
  return w}
function level(def){
  const{W,H}=def,R=new Set();for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!def.mask||def.mask(x+.5,y+.5,W,H))R.add(y*W+x);
  let best=null;
  for(let t=0;t<def.tries;t++){const r=rng(def.seed*1000+t),L=build(R,W,H,def,r);if(!L)continue;
    const shorts=L.filter(p=>p.length<def.min).length;
    const w=harden(L,W,H,def.hard,r),s=score(w)-shorts*3;
    if(!best||s>best.s)best={s,L,w,shorts}}
  if(!best)throw Error('no board '+def.name);
  const{L,w}=best;
  if(new Set(L.flat()).size!==R.size||L.flat().length!==R.size)throw Error('fill');
  const D={1:'R','-1':'L'};
  const lines=L.sort((a,b)=>a[0]-b[0]).map(p=>[p[0]%W,p[0]/W|0,p.slice(1).map((c,i)=>{const d=c-p[i];return d===1?'R':d===-1?'L':d>0?'D':'U'}).join('')]);
  const len=L.map(p=>p.length).sort((a,b)=>b-a);
  console.log(def.name.padEnd(10),W+'x'+H,'cells',R.size,'lines',L.length,'avg',(R.size/L.length).toFixed(1),'max',len[0],'short',best.shorts,'waves',w.length,'free at start',w[0]);
  return{id:def.id,name:def.name,w:W,h:H,lines}}
const K=[[.30,.98],[.30,.90],[.36,.84],[.37,.76],[.44,.66],[.54,.56],[.57,.48],[.50,.46],[.40,.51],[.33,.56],[.26,.63],[.17,.64],[.09,.60],[.06,.52],[.10,.44],[.20,.33],[.26,.23],[.33,.16],[.34,.02],[.46,.10],[.60,.12],[.74,.20],[.85,.33],[.91,.48],[.92,.64],[.89,.78],[.88,.84],[.95,.90],[.95,.98]];
const knight=(x,y,W,H)=>inPoly(K,x/W,y/H);
const defs=[
 {id:'t1',name:'Warm up',W:10,H:14,max:18,min:3,patch:30,band:.45,hard:0,tries:20,seed:1},
 {id:'t2',name:'Stroll',W:14,H:19,max:26,min:3,patch:40,band:.5,hard:250,tries:30,seed:2},
 {id:'t3',name:'Tangle',W:18,H:25,max:34,min:4,patch:45,band:.5,hard:900,tries:30,seed:3},
 {id:'t4',name:'Knight',W:30,H:38,max:46,min:4,patch:55,band:.5,hard:1200,tries:16,seed:4,mask:knight},
 {id:'t5',name:'Deep end',W:24,H:33,max:50,min:4,patch:60,band:.5,hard:2500,tries:16,seed:5},
 {id:'t6',name:'Monster',W:32,H:45,max:70,min:4,patch:80,band:.55,hard:3000,tries:8,seed:6}];
if(require.main===module)fs.writeFileSync('levels.json',JSON.stringify(defs.map(level)));
