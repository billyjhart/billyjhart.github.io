const fs=require('fs');let src=fs.readFileSync('gen.js','utf8').replace("if(require.main===module)","if(0)");
const m=new module.constructor();m.paths=module.paths;m._compile(src+';module.exports={build,harden,waves,ray,rng,score,inPoly,K}',__dirname+'/g.js');
const{build,harden,rng,score,inPoly,K,ray}=m.exports;
const star=Array.from({length:10},(_,i)=>{const r=i%2?.33:.56,a=-Math.PI/2+i*Math.PI/5;return[.5+r*Math.cos(a)*.95,.545+r*Math.sin(a)]});
const SH={ // u,v in 0..1 ; a = height / width
 Diamond:{a:1.25,f:(u,v)=>Math.abs(u-.5)+Math.abs(v-.5)<=.51},
 Heart:{a:1,f:(u,v)=>{const x=(u-.5)*2.28,y=1.24-v*2.26;return(x*x+y*y-1)**3-x*x*y**3<=0}},
 Ball:{a:1,f:(u,v)=>Math.hypot(u-.5,v-.5)<=.5},
 Star:{a:1,f:(u,v)=>inPoly(star,u,v)},
 Moon:{a:1.25,f:(u,v)=>{const x=u*.8,y=v;return Math.hypot(x-.5,y-.5)<=.5&&Math.hypot(x-.83,y-.42)>.40}},
 Arrow:{a:1.3,f:(u,v)=>v<.5?Math.abs(u-.5)<=v+.02:Math.abs(u-.5)<=.25},
 Ghost:{a:1.2,f:(u,v)=>v<.42?Math.hypot(u-.5,(v-.42)*1.19)<=.5:v<.8+.2*Math.abs(Math.sin(u*Math.PI*3))},
 Knight:{a:1.2,f:(u,v)=>inPoly(K,.05+u*.91,v)}};
const NAMES=['Diamond','Heart','Ball','Star','Moon','Arrow','Ghost','Knight'];
// plainer outlines, sprinkled in so it is not 200 rectangles
const PL=[
 (u,v)=>Math.min(u,1-u)*1+Math.min(v,1-v)*1.4>.2,                 // cut corners
 (u,v)=>Math.min(u,1-u)>.17||Math.abs(v-.5)<.32,                   // wide cross
 (u,v)=>Math.abs(u-.5)<=.3+.42*Math.abs(v-.5),                     // hourglass
 (u,v)=>!(u>.62&&v<.24)&&!(u<.38&&v>.76),                          // offset steps
 (u,v)=>(2*Math.abs(u-.5))**3.2+(2*Math.abs(v-.5))**3.2<=1.02];    // pebble
function region(f,W,H){const R=new Set();for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(f((x+.5)/W,(y+.5)/H))R.add(y*W+x);
  const nb=c=>[c%W?c-1:-1,c%W<W-1?c+1:-1,c-W,c+W].filter(n=>R.has(n));
  for(let ch=1;ch;){ch=0;for(const c of[...R])if(nb(c).length<2){R.delete(c);ch=1}}
  let best=new Set(),seen=new Set();for(const c of R){if(seen.has(c))continue;const q=[c],s=new Set(q);while(q.length)for(const n of nb(q.pop()))if(!s.has(n)){s.add(n);q.push(n)}s.forEach(x=>seen.add(x));if(s.size>best.size)best=s}
  // no enclosed pockets
  const vis=new Set(),q=[];for(let y=-1;y<=H;y++)for(let x=-1;x<=W;x++)if(x<0||y<0||x==W||y==H)q.push([x,y]);
  while(q.length){const[x,y]=q.pop();for(const[a,b]of[[x+1,y],[x-1,y],[x,y+1],[x,y-1]]){const c=b*W+a;if(a>=0&&b>=0&&a<W&&b<H&&!best.has(c)&&!vis.has(c)){vis.add(c);q.push([a,b])}}}
  if(vis.size+best.size!==W*H)throw Error('pocket');return best}
const CH=[[8,14],[12,18],[15,22],[18,27],[22,33],[27,39],[32,45],[37,52]];
const curve=n=>n<=10?(n-1)/9*.88:n<=12?[.6,.5][n-11]:n===13?.7:n<=21?.55+(n-14)/7*.45:[.8,.65,.5,.42][n-22];
const STY=[{band:.5,k:1},{band:.32,k:.92},{band:.7,k:1.14},{band:.45,k:1.06}];
const out=[],stats=[];
const ONLY=+process.argv[2];
for(let c=ONLY;c<=ONLY;c++)for(let n=1;n<=25;n++){const i=c*25+n,t=curve(n),[lo,hi]=CH[c],r0=rng(i*7919);
  let W=Math.round(lo+(hi-lo)*t),H=Math.round(W*(1.34+r0()*.12)),R,name;
  if(n===13){name=NAMES[c];const s=SH[name],p=out[out.length-1].cells;for(W=lo;;W++){H=Math.round(W*s.a);R=region(s.f,W,H);if(R.size>=p*1.05||W>=hi+12)break}}
  else{const pick=n>2&&(n+c*2)%5===3;R=region(pick?PL[(c+n)%5]:()=>true,W,H)}
  const st=STY[(n+c)%4],o={max:Math.round((14+R.size**.5*1.3)*st.k),min:R.size<130?3:4,patch:28+R.size/18,band:st.band};
  let best=null;const tries=R.size>1500?6:12;
  for(let k=0;k<tries||(!best&&k<200);k++){const r=rng(i*1000+k),L=build(R,W,H,o,r);if(!L)continue;const sh=L.filter(p=>p.length<o.min).length;
    const w=harden(L,W,H,Math.round((400+R.size*6)*(.35+t*.65)),r),s=w.length*2-w[0]*1.2-w.reduce((a,x)=>a+x*x,0)/L.length*1.5-sh*3;if(!best||s>best.s)best={s,L,w,sh}}
  if(!best)throw Error('fail '+i);const{L,w,sh}=best;if(new Set(L.flat()).size!==R.size||L.flat().length!==R.size)throw Error('fill '+i);
  out.push({id:'L'+i,name,w:W,h:H,cells:R.size,lines:L.sort((a,b)=>a[0]-b[0]).map(p=>[p[0]%W,p[0]/W|0,p.slice(1).map((c,i)=>{const d=c-p[i];return d===1?'R':d===-1?'L':d>0?'D':'U'}).join('')])});
  stats.push({i,c,n,W,H,cells:R.size,lines:L.length,waves:w.length,free:w[0],sh})}
// settle each ramp into order of measured difficulty, so it climbs instead of zigzagging
{const hard=x=>stats[x-ONLY*25].lines+stats[x-ONLY*25].waves*1.5;for(let c=ONLY;c<=ONLY;c++)for(const[a,b,dir]of[[1,10,1],[11,12,-1],[14,21,1],[22,25,-1]]){const ix=[];for(let n=a;n<=b;n++)ix.push(c*25+n-1);const o=ix.slice().sort((x,y)=>dir*(hard(x)-hard(y))),A=o.map(x=>out[x-ONLY*25]),B=o.map(x=>stats[x-ONLY*25]);ix.forEach((x,k)=>{const z=x-ONLY*25;out[z]=A[k];out[z].id='L'+(x+1);stats[z]={...B[k],i:x+1,c,n:x%25+1}})}}
const M=stats[12];console.log('ch',ONLY+1,'peak',Math.max(...stats.map(x=>x.W))+' wide','cells',stats.reduce((a,x)=>a+x.cells,0),'\n lines',stats.map(x=>x.lines).join(' '),'\n waves',stats.map(x=>x.waves).join(' '),'\n free ',stats.map(x=>x.free).join(' '),'shorts',stats.reduce((a,x)=>a+x.sh,0),M.W+'x'+M.H,M.cells,'vs',stats[11].cells);
fs.writeFileSync('ch'+ONLY+'.json',JSON.stringify(out.map(({cells,...l})=>l)));
