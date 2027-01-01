// Picture boards with long, wiggly lines. Same promises as before: every cell filled, always solvable.
const fs=require('fs');const src=fs.readFileSync(__dirname+'/gen.js','utf8').replace('if(require.main===module)','if(0)');
const M=new module.constructor();M._compile(src+';module.exports={harden,ray,rng,inPoly}',__dirname+'/g.js');const{harden,ray,rng,inPoly}=M.exports;
const el=(x,y,a,b=a)=>(u,v)=>((u-x)/a)**2+((v-y)/b)**2<=1,bx=(x,y,X,Y)=>(u,v)=>u>=x&&u<=X&&v>=y&&v<=Y,po=(...p)=>(u,v)=>inPoly(p,u,v);
const or=(...f)=>(u,v)=>f.some(g=>g(u,v)),no=(f,...g)=>(u,v)=>f(u,v)&&!g.some(k=>k(u,v));
const S={ // a = height / width
 Tree:{a:1.15,f:or(el(.5,.33,.5,.33),bx(.37,.5,.63,1))},
 Ring:{a:1,f:no(el(.5,.5,.5),el(.5,.5,.2))},
 Mushroom:{a:1,f:or(no(el(.5,.55,.5,.55),bx(0,.55,1,2)),bx(.33,.5,.67,1))},
 House:{a:1.1,f:no(or(po([.5,0],[1,.42],[0,.42]),bx(.1,.4,.9,1)),bx(.4,.7,.6,1))},
 Plus:{a:1,f:or(bx(.3,0,.7,1),bx(0,.3,1,.7))},
 Fish:{a:.72,f:or(el(.38,.5,.38,.46),po([.62,.5],[1,.04],[1,.96]))},
 Hexagon:{a:1.1,f:po([.5,0],[1,.25],[1,.75],[.5,1],[0,.75],[0,.25])},
 Cloud:{a:.72,f:or(el(.24,.64,.24,.34),el(.5,.42,.27,.42),el(.78,.62,.22,.34),bx(.22,.6,.8,.98))},
 Cat:{a:1,f:or(el(.5,.58,.5,.42),po([.03,0],[.42,.22],[.05,.55]),po([.97,0],[.58,.22],[.95,.55]))},
 Pine:{a:1.35,f:or(po([.5,0],[.82,.34],[.18,.34]),po([.5,.16],[.93,.6],[.07,.6]),po([.5,.36],[1,.86],[0,.86]),bx(.39,.8,.61,1))},
 Frame:{a:1.15,f:or(no(bx(0,0,1,1),bx(.24,.22,.76,.78)),bx(.36,.34,.64,.66))},
 Apple:{a:1.1,f:or(el(.31,.6,.31,.38),el(.69,.6,.31,.38),bx(.3,.35,.7,.9),el(.62,.1,.15,.1))},
 Snowman:{a:1.55,f:or(el(.5,.16,.25,.16),el(.5,.41,.35,.2),el(.5,.76,.5,.26))},
 Bow:{a:.75,f:or(po([0,0],[.55,.42],[.55,.58],[0,1]),po([1,0],[.45,.42],[.45,.58],[1,1]),bx(.38,.3,.62,.7))},
 Balloon:{a:1.45,f:or(el(.5,.36,.5,.36),po([.12,.5],[.88,.5],[.64,.79],[.36,.79]),bx(.33,.84,.67,1))},
 Islands:{a:1.3,f:or(el(.23,.18,.23,.18),el(.77,.18,.23,.18),el(.5,.5,.25,.155),el(.23,.82,.23,.18),el(.77,.82,.23,.18))},
 Bell:{a:1.1,f:or(el(.5,.36,.34,.36),po([.16,.36],[.84,.36],[1,.8],[0,.8]),el(.5,.9,.15,.1))},
 Icecream:{a:1.6,f:or(el(.5,.26,.5,.26),bx(.04,.28,.96,.46),po([.1,.51],[.9,.51],[.57,1],[.43,1]))},
 Boat:{a:1.05,f:or(po([.52,0],[.52,.68],[.02,.68]),po([.6,.16],[.97,.68],[.6,.68]),po([0,.76],[1,.76],[.82,1],[.18,1]))},
 Mug:{a:.95,f:or(bx(0,0,.7,1),no(el(.68,.46,.32,.34),el(.68,.46,.15,.17)))},
 Crown:{a:.8,f:or(po([0,.08],[.27,.5],[.5,0],[.73,.5],[1,.08],[.93,.8],[.07,.8]),bx(.07,.84,.93,1))},
 Rocket:{a:1.7,f:no(or(el(.5,.42,.28,.42),bx(.24,.38,.76,.84),po([.26,.52],[0,.8],[0,.96],[.28,.82]),po([.74,.52],[1,.8],[1,.96],[.72,.82]),bx(.38,.88,.62,1)),el(.5,.34,.11,.065))},
 Flower:{a:1.45,f:or(no(or(...[0,1,2,3,4,5].map(i=>el(.5+.29*Math.cos(i*1.0472+.52),.345+.2*Math.sin(i*1.0472+.52),.21,.145)),el(.5,.345,.3,.2)),el(.5,.345,.11,.076)),bx(.42,.62,.58,1),el(.76,.85,.22,.075))},
 Umbrella:{a:1.05,f:or(no(el(.5,.5,.5,.5),bx(0,.5,1,2)),bx(.44,.48,.56,.94),no(bx(.44,.8,.74,1),bx(.56,.7,.63,.89)))},
 Hourglass:{a:1.4,f:or(bx(0,0,1,.1),bx(0,.9,1,1),po([.06,.1],[.94,.1],[.62,.5],[.94,.9],[.06,.9],[.38,.5]))},
 Turtle:{a:.85,f:or(el(.44,.45,.36,.4),el(.87,.4,.13,.17),bx(.14,.72,.32,1),bx(.56,.72,.74,1),po([.12,.5],[0,.72],[.2,.72]))},
 Bolt:{a:1.5,f:po([.38,0],[.9,0],[.66,.36],[1,.36],[.28,1],[.44,.54],[.06,.54])},
 Duck:{a:.95,f:or(el(.66,.25,.24,.25),el(.44,.7,.44,.3),po([.84,.18],[1,.3],[.84,.38]),po([0,.42],[.3,.62],[.06,.78]),bx(.5,.3,.84,.7))},
 Key:{a:1.9,f:no(or(el(.5,.25,.48,.25),bx(.38,.4,.62,1),bx(.58,.72,.94,.82),bx(.58,.9,.86,1)),el(.5,.23,.19,.1))},
 Smile:{a:1,f:no(el(.5,.5,.5),el(.32,.36,.075,.1),el(.68,.36,.075,.1),no(el(.5,.58,.29,.25),bx(0,0,1,.62)))},
 Butterfly:{a:.95,f:or(el(.22,.27,.22,.27),el(.78,.27,.22,.27),el(.27,.77,.18,.22),el(.73,.77,.18,.22),po([.3,.3],[.7,.3],[.62,.55],[.7,.78],[.3,.78],[.38,.55]),bx(.44,.1,.56,.96))},
 Lightbulb:{a:1.5,f:or(el(.5,.34,.5,.34),po([.14,.5],[.86,.5],[.7,.76],[.3,.76]),bx(.3,.8,.7,.88),bx(.36,.92,.64,1))},
 Window:{a:1.25,f:or(bx(0,0,.46,.46),bx(.54,0,1,.46),bx(0,.54,.46,1),bx(.54,.54,1,1))},
 Car:{a:.62,f:or(po([.2,.42],[.32,0],[.7,0],[.84,.42]),bx(0,.38,1,.76),el(.24,.78,.13,.22),el(.76,.78,.13,.22))},
 Anchor:{a:1.2,f:or(no(el(.5,.14,.19,.15),el(.5,.14,.07,.05)),bx(.41,.24,.59,.98),bx(.2,.34,.8,.45),no(el(.5,.6,.5,.4),el(.5,.52,.3,.27),bx(0,0,1,.6)))},
 Gem:{a:1.1,f:or(no(po([.5,0],[1,.5],[.5,1],[0,.5]),bx(.32,.33,.68,.67)),bx(.42,.42,.58,.58))},
 Drop:{a:1.45,f:or(el(.5,.66,.5,.34),po([.5,0],[.95,.52],[.05,.52]))},
 Bone:{a:.6,f:or(el(.16,.27,.16,.27),el(.16,.73,.16,.27),el(.84,.27,.16,.27),el(.84,.73,.16,.27),bx(.14,.28,.86,.72))}};
function region(f,W,H){const R=new Set();for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(f((x+.5)/W,(y+.5)/H))R.add(y*W+x);
  const nb=c=>[c%W?c-1:-1,c%W<W-1?c+1:-1,c-W,c+W].filter(n=>R.has(n));
  for(let ch=1;ch;){ch=0;for(const c of[...R])if(nb(c).length<2){R.delete(c);ch=1}}
  const seen=new Set();for(const c of[...R]){if(seen.has(c))continue;const q=[c],s=new Set(q);while(q.length)for(const n of nb(q.pop()))if(!s.has(n)){s.add(n);q.push(n)}s.forEach(x=>seen.add(x));if(s.size<8)s.forEach(x=>R.delete(x))}
  // trim empty edges
  const xs=[...R].map(c=>c%W),ys=[...R].map(c=>c/W|0),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),w=x1-x0+1;
  return{W:w,H:y1-y0+1,R:new Set([...R].map(c=>((c/W|0)-y0)*w+c%W-x0))}}
// cut the area into few, long, wiggly paths
function cut(R,W,o,r){
  const P=new Map(),own=new Map();let id=0;for(const c of R){P.set(id,[c]);own.set(c,id++)}
  const put=(k,p)=>{P.set(k,p);for(const c of p)own.set(c,k)},nb=c=>[c%W?c-1:-1,c%W<W-1?c+1:-1,c-W,c+W].filter(n=>R.has(n));
  const end=(p,c)=>p[p.length-1]===c?p:p[0]===c?p.slice().reverse():null;
  const straight=(p,c)=>p.length>1&&p[p.length-1]-p[p.length-2]===c-p[p.length-1];
  const join=(a,b)=>{const i=own.get(a),j=own.get(b);if(i===j)return false;const p=end(P.get(i),a),q=end(P.get(j),b);if(!p||!q||p.length+q.length>o.max)return false;P.delete(j);put(i,p.concat(q.reverse()));return true};
  const E=[];for(const c of R)for(const n of nb(c))if(n>c)E.push([r(),c,n]);E.sort((a,b)=>a[0]-b[0]);
  for(const pass of[0,1])for(const[,a,b]of E){const i=own.get(a),j=own.get(b);if(i===j)continue;const p=end(P.get(i),a),q=end(P.get(j),b);if(!p||!q)continue;if(!pass&&(straight(p,b)||straight(q,a))&&r()<o.wig)continue;join(a,b)}
  // let loose ends wander through their neighbours until they meet and join
  const todo=R.size*o.walk;for(let k=0;k<todo;k++){const ids=k%64===0?(cut.ids=[...P.keys()]):cut.ids,i=ids[r()*ids.length|0],p0=P.get(i);if(!p0)continue;if(p0.length>o.max*.8)continue;
    const p=r()<.5?p0:p0.slice().reverse(),e=p[p.length-1],N=nb(e).filter(n=>own.get(n)!==i||p.indexOf(n)<p.length-2);if(!N.length)continue;const t=N[r()*N.length|0],j=own.get(t);
    if(straight(p,t)&&r()<o.wig*.6)continue;
    if(j===i){const x=p.indexOf(t);put(i,p.slice(0,x+1).concat(p.slice(x+1).reverse()));}
    else{const q=P.get(j);if(end(q,t)){if(join(e,t))continue;else continue}
      const x=q.indexOf(t),A=q.slice(0,x+1),B=q.slice(x+1),C=q.slice(0,x),D=q.slice(x);const two=r()<.5;const keep=two?A:D.slice().reverse(),rest=two?B:C;if(p.length+keep.length>o.max||rest.length<2)continue;
      put(i,p.concat(keep.reverse()));put(j,rest)}
    for(const m of[own.get(e),j]){const q=P.get(m);if(!q)continue;for(const z of[q[0],q[q.length-1]])for(const n of nb(z))if(own.get(n)!==own.get(z)&&end(P.get(own.get(n)),n)&&r()<.9&&join(z,n))break}}
  // no single leftover cells
  for(let g=0;g<40;g++){let ch=0;for(const[k]of[...P]){const p=P.get(k);if(!p||p.length>=o.min)continue;for(const e of[p[0],p[p.length-1]]){let ok=0;for(const n of nb(e).sort(()=>r()-.5)){const j=own.get(n);if(j===k)continue;const q=P.get(j),x=q.indexOf(n),me=(p[0]===e?p:p.slice().reverse());
      const c=[[q.slice(0,x+1).concat(me),q.slice(x+1)],[q.slice(x).reverse().concat(me),q.slice(0,x)]].filter(z=>!z[1].length||z[1].length>=o.min||(g>6&&z[1].length>p.length)||(g>12&&r()<.3));if(!c.length)continue;const z=c[r()*c.length|0];P.delete(k);P.delete(j);put(id++,z[0]);if(z[1].length)put(id++,z[1]);ok=1;ch++;break}if(ok)break}}if(!ch)break}
  // then snip pieces off, for a few long snakes among shorter lines
  const want=Math.round(R.size/o.avg);for(let g=0;g<want*40&&P.size<want;g++){const ids=[...P.keys()],k=ids[r()*ids.length|0],p=P.get(k);if(p.length<o.min*2+1||(p.length>o.max*.55&&r()<.72))continue;
    const n=Math.min(p.length-o.min,o.min+Math.floor(r()**1.6*o.avg*1.3)),q=r()<.5?p:p.slice().reverse();P.set(k,q.slice(n));P.set(id++,q.slice(0,n))}
  return[...P.values()]}
function build(R0,W,H,o,r){const R=new Set(R0),out=[];let stuck=0,c=cut(R,W,o,r);
  while(R.size){let mv=false;const rest=[];for(const p of c.sort(()=>r()-.5)){let ok=null;if(p.length>1)for(const q of r()<.5?[p,p.slice().reverse()]:[p.slice().reverse(),p])if(ray(q,W,H).every(x=>!R.has(x))){ok=q;break}
      if(ok){out.push(ok);for(const x of ok)R.delete(x);mv=true}else rest.push(p)}c=rest;if(!mv){if(++stuck>80)return null;c=cut(R,W,o,r)}}return out}
function make({f,a,target,maxW,maxH,seed,id,name,avg=12.5,tries=6}){
  let g;for(let W=6;W<=maxW;W++){const H=Math.round(W*a);if(H>maxH)break;g=region(f,W,H);if(g.R.size>=target)break}
  const{W,H,R}=g,n=R.size,o={max:Math.round(16+n**.5*1.9),min:3,avg,wig:.82,walk:n>1500?5:8};let best=null;
  for(let t=0;t<tries||(!best&&t<80);t++){const r=rng(seed*1000+t),L=build(R,W,H,o,r);if(!L)continue;const sh=L.filter(p=>p.length<3).length,w=harden(L,W,H,400+n*5,r),s=w.length*2-w[0]*1.2-w.reduce((a,x)=>a+x*x,0)/L.length*1.2-sh*2;if(!best||s>best.s)best={s,L,w,sh}}
  if(!best)throw Error('fail '+name);const{L,w,sh}=best;if(L.flat().length!==n||new Set(L.flat()).size!==n)throw Error('fill');
  return{stat:{id,name,size:W+'x'+H,cells:n,target,lines:L.length,avg:+(n/L.length).toFixed(1),long:Math.max(...L.map(p=>p.length)),short:sh,waves:w.length,free:w[0]},
   level:{id,name,v:2,w:W,h:H,lines:L.sort((a,b)=>a[0]-b[0]).map(p=>[p[0]%W,p[0]/W|0,p.slice(1).map((c,i)=>{const d=c-p[i];return d===1?'R':d===-1?'L':d>0?'D':'U'}).join('')])}}}
module.exports={S,make,bx};
if(require.main===module){const out=[];let k=0;for(const[n,s]of Object.entries(S)){const r=make({...s,target:330,maxW:40,maxH:50,seed:900+k++,id:'x',name:n,tries:3});out.push(r.level);console.log(Object.values(r.stat).slice(1).join(' '))}
 fs.writeFileSync('shapes.json',JSON.stringify(out))}
