// @ts-nocheck -- Ported verbatim from the standalone DevFest 2026 deck (artifact v39).
// The slide data (S), the HTML renderers (T) and the design system sheet are
// string templates on purpose: they produce exactly the markup the deck was
// designed and rehearsed with, so its CSS animations stay pixel-identical.
// App.tsx mounts this markup on the slide engine (navigation, hash, notes).
import i0 from "./assets/img-01.jpg";
import i1 from "./assets/img-02.jpg";
import i2 from "./assets/img-03.jpg";
import i3 from "./assets/img-04.jpg";
import i4 from "./assets/img-05.jpg";
import i5 from "./assets/img-06.webp";
import i6 from "./assets/img-07.webp";
import i7 from "./assets/img-08.jpg";
import i8 from "./assets/img-09.webp";
import i9 from "./assets/img-10.webp";
import i10 from "./assets/img-11.jpg";
import i11 from "./assets/img-12.webp";
import i12 from "./assets/img-13.webp";
import i13 from "./assets/img-14.webp";
import i14 from "./assets/img-15.webp";
import i15 from "./assets/img-16.webp";
import i16 from "./assets/img-17.webp";
import i17 from "./assets/img-18.webp";
import i18 from "./assets/img-19.webp";
import i19 from "./assets/img-20.webp";
import i20 from "./assets/img-21.webp";
import i21 from "./assets/img-22.jpg";
import i22 from "./assets/img-23.jpg";
import i23 from "./assets/img-24.webp";
import i24 from "./assets/img-25.webp";
import i25 from "./assets/img-26.webp";
import i26 from "./assets/img-27.webp";
import i27 from "./assets/img-28.webp";
import i28 from "./assets/img-29.webp";
import i29 from "./assets/img-30.webp";
import i30 from "./assets/img-31.webp";
import i31 from "./assets/img-32.webp";
import i32 from "./assets/img-33.webp";
import i33 from "./assets/img-34.webp";
import i34 from "./assets/img-35.webp";
import i35 from "./assets/img-36.webp";
import i36 from "./assets/img-37.webp";
import i37 from "./assets/img-38.jpg";
import i38 from "./assets/img-39.jpg";
import i39 from "./assets/img-40.jpg";
import i40 from "./assets/img-41.jpg";
import i41 from "./assets/img-42.jpg";
import i42 from "./assets/img-43.webp";
import i43 from "./assets/img-44.jpg";
import i44 from "./assets/img-45.jpg";
import i45 from "./assets/img-46.jpg";
import i46 from "./assets/img-47.jpg";
import i47 from "./assets/img-48.jpg";
import i48 from "./assets/img-49.jpg";
import i49 from "./assets/img-50.jpg";
import i50 from "./assets/img-51.jpg";
import i51 from "./assets/img-52.jpg";
import i52 from "./assets/img-53.jpg";

const I = [i0, i1, i2, i3, i4, i5, i6, i7, i8, i9, i10, i11, i12, i13, i14, i15, i16, i17, i18, i19, i20, i21, i22, i23, i24, i25, i26, i27, i28, i29, i30, i31, i32, i33, i34, i35, i36, i37, i38, i39, i40, i41, i42, i43, i44, i45, i46, i47, i48, i49, i50, i51, i52];
export const reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

const L=(h,desc)=>({t:'log',h,desc});
const S=[
{t:'cover',th:'blue',h:'What if we rebuilt the software stack?',sub:'DevFest 2026',word:'Rebuild'},
{t:'about',th:'ink',name:'Oleg Pustovit',handle:'@olegpustovit',items:['Early-stage startup consulting','Background in cloud and software architecture','Posting daily on X and LinkedIn about cool projects']},
{t:'statement',th:'blue',h:'Founders are building crazy stuff.'},
{t:'pic',th:'ink',src:I[0],alt:'Meme: Founder says my AI startup will disrupt the industry; the industry is a shelf of identical Buzz Lightyears'},
{t:'pic',th:'ink',src:I[1],alt:'TechCrunch: YC Demo Day halted after 37 startups pitch the same agentic Slack bot'},
{t:'about',th:'ink',name:'2026',items:['Rate of advancement','Models that design and write code','No one codes by hand, it seems']},
{t:'pic',th:'ink',src:I[2],alt:'Terminator: a T-800 endoskeleton in a burning wasteland'},
{t:'pic',th:'ink',src:[I[3],I[4]],alt:['Spider-Man: Peter Parker building tech in his lab','Spider-Man: Peter Parker working at his desk']},
{t:'layers',th:'ink',open:0,h:'Typical software'},
{t:'layers',th:'ink',open:1,h:'Typical software, broken down'},
{t:'layers',th:'ink',open:2,h:'Typical software, the overhead'},
{t:'data',th:'ink',h:'Anthropic now improves its models about 2× faster.',big:'1.9×',src:'¹ METR, “Independent Assessment of AI R&D Acceleration at Anthropic in October 2026”, 5 Nov 2026. metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment — chart redrawn from METR’s AECI (capability index) figure (frontier models; values approximate).',pts:[[0,124.5,0,'Claude 3 Opus','s'],[4,130,0],[7,133,0],[11.5,141.5,0],[14.5,144.5,0],[18.5,148,0],[20,152,0],[22.5,157.5,0],[24.5,162.5,1],[25.5,166,1],[27.5,169,0],[28.5,172,1],[29.5,174,1],[30.5,176.5,1],[31,177,1],[31.2,178.6,1,'Model 4 (internal)','e']]},
{t:'data',th:'ink',hand:1,h:'What you can build now',big:'1.9×',src:'¹ METR, “Independent Assessment of AI R&D Acceleration at Anthropic in October 2026”, 5 Nov 2026. metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment — chart redrawn from METR’s AECI (capability index) figure (frontier models; values approximate).',pts:[[0,124.5,0,'Claude 3 Opus','s'],[4,130,0],[7,133,0],[11.5,141.5,0],[14.5,144.5,0],[18.5,148,0],[20,152,0],[22.5,157.5,0],[24.5,162.5,1],[25.5,166,1],[27.5,169,0],[28.5,172,1],[29.5,174,1],[30.5,176.5,1],[31,177,1],[31.2,178.6,1,'Model 4 (internal)','e']]},
{t:'shots',th:'ink',h:'A year ago: OCaml + SDL',src:[I[5],I[6],I[7],I[8],I[9]]},
{t:'pic',th:'ink',h:'Immediate-mode UI, 10 minutes',src:[I[10],I[11]],alt:['First PXUI panel over a sketch','PXUI panel in the Metal baseline']},
{t:'shots',th:'ink',wall:1,alt:'Procedural modeling',src:[I[12],I[13],I[14],I[15],I[16],I[17],I[18],I[19],I[20]]},
{t:'pic',th:'ink',h:'Houdini-style procedural graphs',src:[I[21],I[22]],alt:['Houdini procedural tree and node graph','My node graph: SOP shattered cube']},
{t:'shots',th:'ink',fit:'contain',st:'grid-template-columns:1344px 1fr;grid-template-rows:repeat(4,1fr)',st0:'grid-row:span 4',alt:'UI design iterations',src:[I[23],I[24],I[25],I[26],I[27]]},
{t:'shots',th:'ink',wall:1,alt:'Path tracing',src:[I[28],I[29],I[30],I[31],I[32],I[33],I[34],I[35],I[36]]},
{t:'split',th:'ink',wide:1,h:'Lisp ⇄ graph',items:['Write Lisp, see the node graph','Edit the graph, get Lisp back','Compiles to GPU or CPU and picks where to run'],src:[I[37]]},
{t:'split',th:'ink',fit:'cover',h:'Overnight: Vulkan',items:['Dense geometry in real time','Millions of points updated in a few ms','Rays Lisp → SPIR-V compiler, overnight','Windows port'],src:[I[38],I[39],I[40],I[41]]},
{t:'split',th:'ink',h:'Overnight: OCaml → Rust',items:['GC and allocations were the bottleneck','~200k lines ported overnight','A swarm of Codex and Claude subagents','Worked after a round of fixes'],src:[I[42]]},
{t:'about',th:'ink',fs:110,name:'Rethinking the UI stack',items:['Web UIs dominate, even on the desktop','Heavier and slower than native apps','Can we do better?']},
{t:'gal',th:'ink',big:1,h:'AppKit in TypeScript',items:['AppKit and Cocoa recreated in TypeScript','Objective-C runtime emulated','Running in the browser'],src:[I[43],I[44],I[45]]},
{t:'gal',th:'ink',big:1,h:'TypeScript → native',items:['Script C compiles TypeScript to native','Same code to WASM on the web','Renders through Skia'],src:[I[46],I[47],I[48]]},
{t:'split',th:'ink',h:'I rebuilt React, too.',items:['React-like components, compiled native','Hooks, state and JSX','Just an experiment'],code:"<span class=xk>import</span> { VStack, HStack, Button } <span class=xk>from</span> <span class=xs>\"@scriptc-ui/swiftui\"</span>;\n\n<span class=xk>export</span> <span class=xk>function</span> MaskOpacity(props: Props): JSXElement {\n  <span class=xk>const</span> opacity = useObserved(props.model, selectOpacity);\n  <span class=xk>return</span> (\n    &lt;<span class=xt>VStack</span> spacing={12} alignment={HorizontalAlignment.leading}&gt;\n      &lt;<span class=xt>LabeledSlider</span>\n        title=<span class=xs>\"Opacity\"</span>\n        value={opacity}\n        onChange={(v) =&gt; props.model.updateOpacity(props.maskID, v)}\n        onCommit={() =&gt; props.model.commitGesture(<span class=xs>\"Mask opacity\"</span>)}\n      /&gt;\n      &lt;<span class=xt>HStack</span> spacing={8}&gt;\n        &lt;<span class=xt>Button</span> title=<span class=xs>\"Undo\"</span> onPress={() =&gt; props.model.undo()} /&gt;\n        &lt;<span class=xt>Button</span> title=<span class=xs>\"Redo\"</span> onPress={() =&gt; props.model.redo()} /&gt;\n      &lt;/<span class=xt>HStack</span>&gt;\n    &lt;/<span class=xt>VStack</span>&gt;\n  );\n}"},
{t:'gal',th:'ink',big:1,h:'A real app on it: Recorder',src:[I[49],I[50],I[51],I[52]]},
{t:'tk0',th:'ink',h:'Takeaways'},
{t:'tk',th:'ink',k:0,h:'Embrace the exponential',items:['Generate readable code, don’t hand-write it','You may not even read all of it','Keep it modular']},
{t:'tk',th:'ink',k:1,h:'Know your hardware'},
{t:'tk',th:'ink',k:2,h:'Measure what matters',items:['Pick what matters. For me: speed','Collect all the data','Look at it many ways','No hard-coded limits']},
{t:'tk',th:'ink',k:3,h:'Old paradigms fall apart',alt:'rust',items:['Rust over Python, even for web APIs','A fraction of the memory','You only own the validation loop']},
{t:'tk',th:'ink',k:3,cont:1,h:'Old paradigms fall apart',items:['Local compute over the cloud','Personal apps over SaaS','Need a database? Build it: CRDTs, offline, background sync']},
{t:'thanks',th:'ink',big:'Thank you',small:'Q&amp;A'}];
S.filter(d=>d.t==='log').forEach((d,j)=>{d.th=j%2?['paper','blue','orange'][(j>>1)%3]:'ink'});

const pad=(n,w=2)=>String(n).padStart(w,'0');
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const CH='░▒▓█■□▪◆◇○●◎+×#%&*/<>=:;.·01Ø¤§';
const WORDS=['REBUILD','STACK','GPU','OCAML','RUST','VULKAN','METAL','PXUI','SIGNAL','RAW_COMPUTE','LAYER','0x7F'];
const esc=c=>c==='<'?'&lt;':c==='>'?'&gt;':c==='&'?'&amp;':c;
const chrome=()=>'';
const corners='<i class="co a"></i><i class="co b"></i><i class="co c"></i><i class="co d"></i>';
const win=(title,body,style,size=34)=>`<div class="win" data-m="rise" style="${style}"><div class="win-bar"><span>${title}</span><b>×</b></div><div class="win-body" style="font-size:${size}px">${body}<span class="caret"></span></div></div>`;

/* exploded isometric stack */
const W=260,HH=112,pts=a=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
let ROT=0;const P=(u,v,z=0)=>{if(ROT){const x=u-.5,y=v-.5,c=Math.cos(ROT),s=Math.sin(ROT);u=x*c-y*s+.5;v=x*s+y*c+.5}return[(u-v)*W,-HH+(u+v)*HH-z]};
const poly=(a,c='')=>`<polygon class="${c}" points="${pts(a)}"/>`;
const quad=(u0,v0,u1,v1,z=0,c='')=>poly([P(u0,v0,z),P(u1,v0,z),P(u1,v1,z),P(u0,v1,z)],c);
const ln=(u0,v0,u1,v1,z=0,c='')=>`<polyline class="${c}" points="${pts([P(u0,v0,z),P(u1,v1,z)])}"/>`;
const slab=(t,c='')=>{const a=P(0,0),b=P(1,0),q=P(1,1),e=P(0,1),dn=p=>[p[0],p[1]+t];return poly([e,q,dn(q),dn(e)],'f '+c)+poly([q,b,dn(b),dn(q)],'f '+c)+poly([a,b,q,e],'f '+c)};
const COST=['What actually does the work','IPC · syscalls · context switches','+1–2 frames of latency','+150–300 MB RAM · style, layout, paint','+50–100 MB heap · JIT · GC pauses','+100–150 KB JS · re-render, diff','~1 MB · the code you wrote'];
const LAYERS=['CPU · GPU · memory','OS · kernel','Graphics API · drivers','Browser engine','JS runtime','UI framework','Your app'];
function art(k){const r=rng(k*31+7);let s='';
 if(k===0){s=slab(30);const N=7,c=1/N;for(let d=0;d<2*N-1;d++)for(let i=Math.max(0,d-N+1);i<=Math.min(d,N-1);i++){const j=d-i,u0=i*c+.02,v0=j*c+.02,u1=u0+c-.04,v1=v0+c-.04,z=8+r()*18;s+=poly([P(u0,v1,z),P(u1,v1,z),P(u1,v1),P(u0,v1)],'f')+poly([P(u1,v1,z),P(u1,v0,z),P(u1,v0),P(u1,v1)],'f')+quad(u0,v0,u1,v1,z,'f')}}
 if(k===1){s=slab(10);for(let x=1;x<20;x++)s+=ln(x/20,0,x/20,1,0,'thin')+ln(0,x/20,1,x/20,0,'thin')}
 if(k===2){s=slab(6);for(const v of [.14,.32,.5,.68,.86])s+=ln(0,v,1,v,4)+ln(0,v+.03,1,v+.03,4);for(const u of [.22,.62])s+=ln(u,0,u,1,10)+ln(u+.03,0,u+.03,1,10)}
 if(k===3){s=quad(0,0,1,1,0,'f thin');const z=(u,v)=>16*Math.sin(u*7+1)*Math.cos(v*5)+7*Math.sin((u+v)*11);const N=18,line=f=>`<polyline class="thin" points="${pts(Array.from({length:N+1},(_,x)=>f(x/N)))}"/>`;for(let y=0;y<=N;y++){const t=y/N;s+=line(q=>P(q,t,z(q,t)))+line(q=>P(t,q,z(t,q)))}}
 if(k===4){s=quad(0,0,1,1,0,'f thin dash');for(let x=0;x<320;x++){const p=P(r(),r(),r()*14);s+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(1+r()*1.6).toFixed(1)}"/>`}}
 if(k===5){s=quad(0,0,1,1,0,'f');for(const [a,b,c,e,z] of [[.06,.06,.94,.94,0],[.1,.1,.9,.28,8],[.1,.34,.46,.9,8],[.52,.34,.9,.6,8],[.52,.66,.9,.9,8],[.14,.4,.42,.6,16],[.14,.66,.42,.86,16]])s+=quad(a,b,c,e,z)}
 if(k===6){s=slab(14,'acc')+quad(.06,.06,.94,.94,0,'acc')+ln(.06,.17,.94,.17,0,'acc');for(const u of [.11,.16,.21]){const p=P(u,.115);s+=`<circle class="ac" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4"/>`}for(const [v,u] of [[.28,.62],[.35,.78],[.42,.5]])s+=ln(.12,v,u,v,0,'acc');s+=quad(.12,.54,.48,.88,0,'acc')+quad(.54,.54,.88,.88,0,'acc')}
 return s}
const GAP=100,CX=760,ys=LAYERS.map((_,k)=>540+(3-k)*GAP);

const blk=(u0,v0,u1,v1,z,h,c='f')=>poly([P(u0,v1,z+h),P(u1,v1,z+h),P(u1,v1,z),P(u0,v1,z)],c)+poly([P(u1,v1,z+h),P(u1,v0,z+h),P(u1,v0,z),P(u1,v1,z)],c)+quad(u0,v0,u1,v1,z+h,c);
const vln=(a,b,c)=>'<polyline class="'+c+'" points="'+pts([a,b])+'"/>';
let TKID=0;const TKA={
 mods:{vb:'-290 -195 580 360',s:()=>{let s=quad(-.04,-.04,1.04,1.04,0,'f thin dash');const n=3,c=1/n,r=rng(5);let o=0;for(let d=0;d<2*n-1;d++)for(let i=Math.max(0,d-n+1);i<=Math.min(d,n-1);i++){const j=d-i,u0=i*c+.03,v0=j*c+.03,u1=u0+c-.06,v1=v0+c-.06,h=34,a2=(i===2&&j===2)?' acc':'';let g=blk(u0,v0,u1,v1,0,h,'f'+a2);if(true){const ind=[0,.12,.12,0],len=[.5,.4,.55,.3];for(let k=0;k<4;k++){const v=v0+(v1-v0)*(.24+k*.16),a=u0+(u1-u0)*(.14+ind[k]);g+=ln(a,v,a+(u1-u0)*len[k],v,h,'code'+a2)}}s+='<g class="mod" style="--d:'+(200+o*140)+'ms">'+g+'</g>';o++}return s}},
 hw:{vb:'-470 -440 1060 620',g:()=>'',s:()=>{const r=rng(21);let s='',o=0;const cell=(u0,v0,u1,v1,z)=>'<g style="--d:'+(600+r()*1800).toFixed(0)+'ms">'+quad(u0,v0,u1,v1,z,'cell')+'</g>';
  s+=slab(10);for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]])s+=vln(P(u,v,0),P(u,v,150),'thin dash');
  s+=blk(.08,.1,.4,.42,0,30);for(let a=0;a<4;a++)for(let b=0;b<4;b++)s+=cell(.11+a*.075,.13+b*.075,.17+a*.075,.19+b*.075,30);
  s+=blk(.52,.08,.92,.5,0,30);for(let a=0;a<8;a++)for(let b=0;b<8;b++)s+=cell(.545+a*.046,.105+b*.046,.58+a*.046,.14+b*.046,30);
  for(let k=0;k<4;k++){const v0=.56+k*.09;s+=blk(.08,v0,.46,v0+.05,0,40);for(let c=0;c<6;c++)s+=cell(.1+c*.06,v0+.008,.15+c*.06,v0+.042,40)}
  s+=quad(0,0,1,1,150,'thin dash');
  const B=[[.24,.26,30],[.72,.29,30],[.27,.72,40]];for(const [u,v,z] of B)for(const du of [-.05,0,.05]){const a=P(u+du,v,250),b=P(u+du,v,z);s+=vln(a,b,'bus');const d='M'+a[0].toFixed(1)+' '+a[1].toFixed(1)+'L'+b[0].toFixed(1)+' '+b[1].toFixed(1);s+='<circle class="pls" r="4"><animateMotion dur="1.1s" repeatCount="indefinite" begin="-'+(r()*1.1).toFixed(2)+'s" path="'+d+'"/></circle>'}
  s+=blk(.12,.12,.88,.88,250,12,'f acc');for(let k=0;k<6;k++){const v=.22+k*.09,ind=(k%3)*.05;s+=ln(.22+ind,v,.22+ind+.18+r()*.3,v,262,'code acc')}
  const lab=(p,x,t,c,left)=>'<polyline class="lead" points="'+p[0].toFixed(1)+','+p[1].toFixed(1)+' '+x+','+p[1].toFixed(1)+'"/><text class="lbl'+(c?' la':'')+'" x="'+(left?x-16:x+16)+'" y="'+(p[1]+8).toFixed(1)+'"'+(left?' text-anchor="end"':'')+'>'+t+'</text>';
  s+='<g class="hwl">'+lab(P(.88,.5,262),360,'Your app',1)+lab(P(.92,.29,30),360,'GPU')+lab(P(.08,.1,30),-330,'CPU',0,1)+lab(P(.08,.72,40),-330,'RAM',0,1)+'</g>';return s}},
 metrics:{vb:'0 0 1000 560',s:()=>{const M=[['Build time','#7b7bff',52],['Load time','#3dff5c',86],['RAM','#ff5a14',38],['Test time','#e2e1dc',70]];let s='';M.forEach(([t,c,f],m)=>{const x=m*262;s+='<rect x="'+x+'" y="0" width="118" height="34" rx="6" fill="'+c+'"/><text class="mchip" x="'+(x+12)+'" y="23">METRIC '+(m+1)+'</text><text class="mlab" x="'+x+'" y="100">'+t+'</text>';for(let r=0;r<14;r++)for(let q=0;q<10;q++){const idx=(13-r)*10+q,on=idx<f;s+='<circle class="md'+(on?' v':'')+'" cx="'+(x+10+q*23)+'" cy="'+(170+r*23)+'" r="9" style="fill:'+(on?c:'#262626')+';--d:'+(300+m*250+idx*9)+'ms"/>'}});return s}},
rust:{vb:'0 0 1000 700',s:()=>{const id='tk'+(TKID++);let s='';
 const G=(x,lab,c,n)=>{s+='<text class="mlab" x="'+x+'" y="40">'+lab+'</text>';for(let r=0;r<12;r++)for(let q=0;q<16;q++){const idx=(11-r)*16+q,on=idx<n;s+='<circle class="md'+(on?' v':'')+'" cx="'+(x+10+q*24)+'" cy="'+(90+r*24)+'" r="9" style="fill:'+(on?c:'#262626')+';--d:'+(200+idx*5)+'ms"/>'}};
 G(40,'Python','#e2e1dc',178);G(580,'Rust','#ff5a14',22);
 const cx=500,cy=575,R=100,N=[['write',-90],['compile',30],['test',150]];
 s+='<path id="'+id+'l" d="M'+cx+' '+(cy-R)+'a'+R+' '+R+' 0 1 1 -.1 0" fill="none" stroke="#f4f4f0" stroke-width="2" stroke-dasharray="4 8"/>';
 N.forEach(([t,a])=>{const r=a*Math.PI/180,x=cx+R*Math.cos(r),y=cy+R*Math.sin(r);s+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="7" fill="#0b0b0c" stroke="#f4f4f0" stroke-width="2"/><text class="mlab" x="'+(x+(a===-90?0:a<90?22:-22)).toFixed(1)+'" y="'+(y+(a===-90?-22:8)).toFixed(1)+'" text-anchor="'+(a===-90?'middle':a<90?'start':'end')+'">'+t+'</text>'});
 s+='<circle r="9" fill="#ff5a14"><animateMotion dur="2.4s" repeatCount="indefinite"><mpath href="#'+id+'l"/></animateMotion></circle>';return s}},
 sync:{vb:'0 0 1000 840',s:()=>{const id='tk'+(TKID++);let s='<defs><marker id="'+id+'a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0 1L9 5L0 9" fill="none" stroke="#f4f4f0" stroke-width="1.6"/></marker><clipPath id="'+id+'c"><rect width="1000" height="840"/></clipPath></defs><g clip-path="url(#'+id+'c)" class="floor">';
  for(let x=-2000;x<=3000;x+=250)s+='<path d="M500 300L'+x+' 840"/>';for(let k=1;k<=10;k++){const y=300+Math.pow(k/10,2)*540;s+='<path d="M0 '+y.toFixed(1)+'H1000"/>'}s+='</g>';
  const dots=(x,y,w,h)=>{let t='';for(let a=x+20;a<x+w-12;a+=22)for(let b=y+20;b<y+h-12;b+=22)if((a*7+b*3)%5<2)t+='<circle class="dot" cx="'+a+'" cy="'+b+'" r="2.5"/>';return t};
  s+='<rect class="dev" x="100" y="400" width="250" height="160" rx="6"/>'+dots(100,400,250,160)+'<path class="dev" d="M80 568H370L400 594H50Z"/>';
  s+='<rect class="dev" x="790" y="370" width="130" height="240" rx="18"/>'+dots(790,370,130,240);
  s+='<rect class="dev" x="380" y="590" width="260" height="160" rx="6"/>'+dots(380,590,260,160)+'<path class="dev" d="M495 750h30v28h-30zM455 778h110v8h-110z"/>';
  const E=['M362 470Q575 350 778 470','M855 622Q860 700 652 670','M368 670Q240 680 225 606'];
  E.forEach((d,j)=>{s+='<path class="arc" marker-start="url(#'+id+'a)" marker-end="url(#'+id+'a)" d="'+d+'"/>';for(let q=0;q<2;q++)s+='<circle class="pk" r="8"><animateMotion dur="3.2s" repeatCount="indefinite" begin="-'+(j*.9+q*1.6)+'s" path="'+d+'"'+(q?' keyPoints="1;0" keyTimes="0;1" calcMode="linear"':'')+'/></circle>'});
  s+='<text class="pn" x="575" y="392" text-anchor="middle">CRDT sync</text><text class="pn" x="510" y="820" text-anchor="middle">OFFLINE-FIRST</text>';
  s+='<path class="cloud" d="M440 200a42 42 0 0 1 14-80a58 58 0 0 1 108-12a46 46 0 0 1 58 46a38 38 0 0 1-12 46Z"/><path class="nx" d="M455 80L625 225M625 80L455 225"/>';return s}}};
function drawMods(cv,t){const dpr=devicePixelRatio||1,cw=cv.clientWidth,ch=cv.clientHeight;if(!cw)return;if(cv.width!==Math.round(cw*dpr)){cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr)}const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,cw,ch);
 const Wc=Math.min(cw*.45,ch*1.05),HC=Wc*.4308,cx=cw/2,cy=ch*.52,P=(u,v,z)=>[cx+(u-v)*Wc,cy-HC+(u+v)*HC-z];
 const PH=[3,6,12,24,48],IN=1.2,PD=1.9,HOLD=1.6,FADE=.6,LEN=IN+4*PD+HOLD+FADE;let T=reduced?0.99*IN:t%LEN,N,prev=0,loc,alpha=1;
 if(T<IN){N=3;loc=T/IN}else{const k=Math.floor((T-IN)/PD);if(k<4){prev=PH[k];N=PH[k+1];loc=Math.min(1,(T-IN-k*PD)/1.1)}else{N=48;loc=1;const f=T-IN-4*PD-HOLD;if(f>0)alpha=1-f/FADE}}
 c.globalAlpha=Math.max(0,alpha);c.lineJoin='round';
 c.setLineDash([3,6]);c.lineWidth=1;c.strokeStyle='rgba(244,244,240,.45)';c.beginPath();for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){const p=P(u-.0,v-.0,0);c.lineTo(p[0],p[1])}c.closePath();c.stroke();c.setLineDash([]);
 const face=(a,fill,stroke)=>{c.beginPath();c.moveTo(a[0][0],a[0][1]);for(let k=1;k<a.length;k++)c.lineTo(a[k][0],a[k][1]);c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=stroke;c.stroke()};
 const block=(n,i,j,e,or)=>{const cs=1/n,g=cs*.1,u0=i*cs+g/2,v0=j*cs+g/2,u1=u0+cs-g,v1=v0+cs-g,h=Wc*.13*(3/n)*e,s=or?'#ff5a14':'#f4f4f0',bg='#0b0b0c';c.lineWidth=Math.max(.5,1.6*Math.sqrt(3/n));
  face([P(u0,v1,h),P(u1,v1,h),P(u1,v1,0),P(u0,v1,0)],bg,s);face([P(u1,v1,h),P(u1,v0,h),P(u1,v0,0),P(u1,v1,0)],bg,s);face([P(u0,v0,h),P(u1,v0,h),P(u1,v1,h),P(u0,v1,h)],bg,s);
  if(n===3&&e>=1){c.lineWidth=2;c.strokeStyle=or?'rgba(255,90,20,.8)':'rgba(244,244,240,.38)';const ind=[0,.12,.12,0],len=[.5,.4,.55,.3];for(let k=0;k<4;k++){const v=v0+(v1-v0)*(.24+k*.16),a=u0+(u1-u0)*(.14+ind[k]),b=a+(u1-u0)*len[k],p=P(a,v,h),q=P(b,v,h);c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke()}}};
 const PN=prev||N,sw=(pi,pj)=>{const s=PN>1?(pi+pj)/(2*PN-2):0;return Math.max(0,Math.min(1,(loc-s*.8)/.2))};
 for(let d=0;d<2*N-1;d++)for(let i=Math.max(0,d-N+1);i<=Math.min(d,N-1);i++){const j=d-i,pi=prev?i>>1:i,pj=prev?j>>1:j,e=sw(pi,pj),or=i===N-1&&j===N-1;
  if(e>0)block(N,i,j,1-Math.pow(1-e,3),or);else if(prev&&i%2===0&&j%2===0)block(prev,pi,pj,1,pi===prev-1&&pj===prev-1)}
 c.globalAlpha=1}
const TKS=[{a:'mods',t:'Embrace the exponential'},{a:'hw',t:'Know your hardware'},{a:'metrics',t:'Measure what matters'},{a:'sync',t:'Old paradigms fall apart'}];
const tkSvg=(a,cls,st)=>'<svg class="iso '+cls+'"'+(st||'')+' viewBox="'+TKA[a].vb+'" preserveAspectRatio="xMidYMid meet">'+TKA[a].s()+'</svg>';
const T={
cover:(d,n)=>`<pre class="gf" data-r="10" data-c="150" data-m="flick" style="left:0;top:0;right:0;height:230px"></pre>
<div class="ck" data-m="type" style="right:120px;top:288px">${d.sub}</div>
<div class="echo" style="left:120px;top:270px">${Array.from({length:5},(_,j)=>`<div data-m="flick" style="--i:${j};color:rgba(244,244,240,${j?Math.max(.16,.6-j*.11):1})">${d.h.replace(/<br>/g,' ')}${j?'':'<span class="caret"></span>'}</div>`).join('')}</div>
<div class="giant" style="left:104px;bottom:110px"><span class="helv" data-m="glitch" style="--i:6">${d.word}</span><span class="helv slice" aria-hidden="true">${d.word}</span></div>`,
about:(d,n)=>`<h1 class="helv" data-m="slam" style="--i:1;left:112px;top:150px;font-size:${d.fs||150}px">${d.name}</h1>
<ol class="facts" style="left:120px;top:420px;width:1680px">${d.items.map((t,j)=>`<li data-m="rise" style="--i:${j+2}"><span>${pad(j+1)}</span><b class="helv">${t}</b></li>`).join('')}</ol>
${d.handle?`<div class="helv" data-m="rise" style="--i:6;left:220px;top:820px;font-size:96px;letter-spacing:-.035em;color:var(--acc)">${d.handle}</div>`:''}`,
strips:(d,n)=>{const fs=Math.min(220,Math.floor(720/(Math.max(...d.strips.map(s=>s.w.length))*.55)));return `<h1 class="hw" data-m="slam" style="--i:1;left:120px;top:150px;width:720px;font-size:96px">${d.h}</h1>
${d.sub?`<p class="sub" data-m="rise" style="--i:2;left:120px;bottom:140px;width:640px">${d.sub}</p>`:''}
<div class="strips">${d.strips.map((s,j)=>`<div class="strip s-${s.c}" data-m="rise" style="--i:${j+2}"><div class="strip-w"><span style="font-size:${fs}px">${s.w}</span></div></div>`).join('')}</div>`},
window:(d,n)=>`<h1 class="hn" data-m="slam" style="--i:1;left:120px;top:150px;font-size:76px">${d.h}</h1>
${win('original_idea.txt',d.me,'--i:2;left:120px;top:300px;width:760px',54)}
<div class="rep">${Array.from({length:9},(_,j)=>`<div data-m="flick" style="--i:${j+3}">${d.rep}</div>`).join('')}</div>
<div class="pix" data-m="glitch" style="--i:12;left:112px;bottom:120px;font-size:132px">${d.big}</div>`,
layers:(d,n)=>d.open
 ?`<svg class="iso" width="1920" height="1080" viewBox="0 0 1920 1080">${LAYERS.map((l,k)=>`<g class="ly${d.open>1?' st':''}" style="--i:${6-k};--dx:${960-CX}px;--dy:${540-ys[k]}px"><g transform="translate(${CX},${ys[k]})">${art(k)}</g></g>`).join('')}${LAYERS.map((l,k)=>`<g class="lb${d.open>1?' st':''}" style="--i:${6-k}"><polyline class="lead" points="${CX+W+24},${ys[k]} 1290,${ys[k]}"/><text class="lbl${k===6?' la':''}" x="1310" y="${ys[k]+8}">${l}</text>${d.open>1?`<text class="cost${k===6?' la':''}" style="--i:${6-k}" x="1310" y="${ys[k]+42}">${COST[k]}</text>`:''}</g>`).join('')}</svg>`
 :`<svg class="iso" width="1920" height="1080" viewBox="0 0 1920 1080"><g class="hero" data-m="slam" style="transform-origin:960px 540px"><g transform="translate(960,540) scale(1.7)">${art(6)}</g></g></svg>`,
image:(d,n)=>`<h1 class="hn" data-m="slam" style="--i:1;left:120px;top:150px;width:580px;font-size:80px">${d.h}</h1>
<div class="frame" data-m="rise" style="--i:2;left:760px;top:150px;width:1040px;height:585px">${corners}<div class="ph"><b>[ ${d.ph} ]</b></div></div>`,
data:(d,n)=>{const X=m=>80+m*(920/32),Y=v=>580-(v-120)*(550/65),b=148.25;let r=7;const j=()=>(r=r*16807%2147483647)/2147483647-.5;
const hp=Array.from({length:23},(_,k)=>{const t=k/22;return [X(0)+t*(1010-X(0))+j()*6,590-560*Math.pow(t,2.6)+j()*8]});
const hd=o=>{const P=hp.map(([x,y])=>[(x+o).toFixed(1),(y+o*.6).toFixed(1)]);let s='M'+P[0];for(let k=1;k<P.length-1;k++)s+=' Q'+P[k]+' '+((+P[k][0]+ +P[k+1][0])/2).toFixed(1)+','+((+P[k][1]+ +P[k+1][1])/2).toFixed(1);return s+' L'+P[P.length-1]};
return `<svg class="chart" ${d.hand?'':'data-m="wipe"'} style="--i:1;left:278px;top:100px" width="1365" height="840" viewBox="0 0 1040 640"><g class="metr">${[130,150,170].map(v=>`<path class="g" d="M80 ${Y(v)}H1020"/>`).join('')}${[[0,'2024'],[10,'2025'],[22,'2026']].map(([m,l])=>`<text x="${X(m)}" y="630" text-anchor="middle">${l}</text>`).join('')}<path class="bk" d="M${X(19)} 30V580"/><path class="t0" d="M${X(0)} ${Y(124.5)}L${X(19)} ${Y(b)}"/><path class="t0 dd" d="M${X(19)} ${Y(b)}L${X(31)} ${Y(b+15)}"/><path class="t1" d="M${X(19)} ${Y(b)}L${X(31)} ${Y(b+29)}"/>${d.pts.map(([m,v,int,lab,a])=>`<circle cx="${X(m)}" cy="${Y(v)}" r="9" class="${int?'pi':'pp'}"/>${lab&&!d.hand?`<text x="${X(m)+(a==='s'?16:-16)}" y="${Y(v)-18}" text-anchor="${a==='s'?'start':'end'}">${lab}</text>`:''}`).join('')}</g>${d.hand?`<filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="9"/></filter><g filter="url(#rough)"><path class="hand" pathLength="1" d="${hd(0)}"/><path class="hand h2" pathLength="1" d="${hd(2.5)}"/></g><text class="hlab" x="900" y="62" text-anchor="end">Difficulty of what</text><text class="hlab" x="900" y="108" text-anchor="end">you can build</text>`:''}</svg>
<p class="src" style="right:278px;top:950px">*METR, Nov 2026</p>`},
chart:(d,n)=>`<h1 class="hn" data-m="slam" style="--i:1;left:120px;top:150px;width:560px;font-size:88px">${d.h}</h1>
<svg class="chart" data-m="wipe" style="--i:2;left:760px;top:180px" width="1040" height="620" viewBox="0 0 1040 620"><path class="ax" d="M60 20V560H1040"/><path class="ca" d="M60 540Q700 530 1000 50"/><path class="cb" d="M60 556Q700 548 1000 140"/><text x="1036" y="600" text-anchor="end">TIME →</text></svg>
<div class="legend" data-m="rise" style="--i:3;left:860px;top:220px"><div><i></i>${d.a}</div><div><i class="lb"></i>${d.b}</div></div>`,
log:(d,n)=>`<h1 class="hn" data-m="slam" style="--i:1;left:120px;top:150px;width:600px;font-size:84px">${d.h}</h1>
<div class="frame" data-m="rise" style="--i:2;left:800px;top:150px;width:1000px;height:562px">${corners}<div class="ph"><b>[ ${d.desc} ]</b></div></div>`,
pic:(d,n)=>`${d.h?`<h1 class="hn" data-m="slam" style="--i:1;left:120px;top:120px;font-size:80px">${d.h}</h1>`:''}<div class="picw"${d.h?' style="top:260px"':''}>${[].concat(d.src).map((s,j)=>`<img data-m="rise" style="--i:${j+1}" src="${s}" alt="${[].concat(d.alt)[j]}">`).join('')}</div>`,
shots:(d,n)=>`${d.h?`<h1 class="hn" data-m="slam" style="--i:1;left:120px;top:120px;font-size:80px">${d.h}</h1>`:''}
<div class="shots${d.wall?' wall':''}" style="${d.h?'':'top:120px;height:840px;'}${d.wall?'grid-template-rows:repeat('+(d.src.length>5?3:2)+',1fr)':''}${d.st?';'+d.st:''}">${d.src.map((s,j)=>`<img data-m="rise" style="--i:${j+2}${d.fit?';object-fit:'+(Array.isArray(d.fit)?d.fit[j]:d.fit):''}${j===0&&d.st0?';'+d.st0:''}" src="${s}" alt="">`).join('')}</div>`,
split:(d,n)=>`<h1 class="hn" data-m="slam" style="--i:1;left:120px;top:120px;width:580px;font-size:72px">${d.h}</h1>
<ol class="facts sm" style="${d.wide?'left:120px;top:800px;width:1680px;grid-template-columns:repeat(3,1fr)':'left:120px;top:'+(d.lt||400)+'px;width:560px'}">${d.items.map((t,j)=>`<li data-m="rise" style="--i:${j+2}"><span>${pad(j+1)}</span><b class="helv">${t}</b></li>`).join('')}</ol>
${d.code?`<pre class="code" data-m="rise" style="--i:2">${d.code}</pre>`:`<div class="splitw" style="--c:${d.src.length>4?3:d.src.length>2?2:1};${d.wide?'left:120px;top:250px;width:1680px;height:500px':''}">${d.src.map((s,j)=>`<img data-m="rise" style="--i:${j+2};object-fit:${d.fit||'contain'}" src="${s}" alt="">`).join('')}</div>`}`,
gal:(d,n)=>`<h1 class="hn" data-m="slam" style="--i:1;left:120px;top:90px;font-size:72px">${d.h}</h1>
${d.items?`<ol class="facts sm frow" style="left:120px;top:196px;width:1680px;grid-template-columns:repeat(${d.items.length},1fr)">${d.items.map((t,j)=>`<li data-m="rise" style="--i:${j+2}"><span>${pad(j+1)}</span><b class="helv">${t}</b></li>`).join('')}</ol>`:''}
<div class="galw${d.big?' big':''}" style="--c:${d.c||d.src.length};${d.big?'grid-template-rows:repeat('+(d.src.length-1)+',1fr);':''}top:${d.items?290:210}px">${d.src.map((s,j)=>`<img data-m="rise" style="--i:${j+3}" src="${s}" alt="">`).join('')}</div>`,
tk0:(d,n)=>'<h1 class="hn" data-m="slam" style="--i:1;left:120px;top:120px;font-size:80px">'+d.h+'</h1><div class="tk0">'+TKS.map((k,j)=>'<div data-m="rise" style="--i:'+(j+2)+'">'+tkSvg(k.a,'tks')+'</div>').join('')+'</div>',
tk:(d,n)=>{const k=d.k,X=j=>120+j*430+195,Y=905,BX=1280,BY=450,SC=.214,DS=[1.588,1.496,1.433,2.145];/* DS: overview (384x380) / row (390x150) drawing scale per viewBox */return '<h1 class="hn" data-m="slam" style="--i:1;left:120px;top:140px;width:600px;font-size:72px">'+TKS[k].t+'</h1>'+(d.items?'<ol class="facts sm nonum" style="left:120px;top:400px;width:580px">'+d.items.map((t,j)=>'<li data-m="rise" style="--i:'+(j+4)+'"><b class="helv">'+t+'</b></li>').join('')+'</ol>':'')+'<div class="tkbig'+(d.cont?' cont':'')+'" style="'+(k===0?'--fx:-968px;--fy:30px;--s:.41':'--fx:'+(X(k)-BX)+'px;--fy:'+(Y-BY)+'px;--s:'+SC)+'">'+(k===0?'<canvas class="tkcv" data-live="mods"></canvas>':tkSvg(d.alt||TKS[k].a,'tkb'))+'</div><div class="tkrow'+(k===0?' from0':'')+'">'+TKS.map((t,j)=>'<div class="'+(j===k?'cur':'')+(j===k-1&&!d.cont?' back':'')+'" style="--bx:'+(BX-X(j))+'px;--by:'+(BY-Y)+'px;--bs:'+(1/SC).toFixed(3)+';--dx:'+(2*j-3)+'px;--dy:-425px;--ds:'+DS[j]+'">'+tkSvg(t.a,'tks')+'<span>'+t.t+'</span></div>').join('')+'</div>'},
thanks:(d,n)=>{const im=S.slice(13,27).flatMap(x=>[].concat(x.src||[])).filter(s=>typeof s==='string'),C=6,col=c=>{const a=im.filter((_,k)=>k%C===c);return a.concat(a).map(s=>'<img src="'+s+'" alt="">').join('')};return '<div class="tymo" aria-hidden="true">'+Array.from({length:C},(_,c)=>'<div style="--t:'+(70+c*9)+'s">'+col(c)+'</div>').join('')+'</div><div class="tyx"><h1 class="helv" data-m="slam" style="--i:1">'+d.big+'</h1><div class="tyh" data-m="rise" style="--i:3">'+d.small+'</div></div>'},
statement:(d,n)=>`<h1 class="hw" data-m="slam" style="--i:1;left:120px;top:150px;width:1680px;font-size:${d.fs||150}px">${d.h}</h1>
${d.x?`<div class="xs" style="left:120px;top:${d.xt}px">${d.x.map((x,j)=>`<b class="x" data-m="rise" style="--i:${j+3}">${x}</b>`).join('')}</div>`:''}`,
close:(d,n)=>`<pre class="gf" data-r="10" data-c="150" data-m="flick" style="left:0;top:0;right:0;height:230px"></pre>
${win('question.txt',d.q,'--i:2;left:120px;top:190px;width:900px',52)}
<b class="stamp" data-m="slam" style="--i:6;right:170px;top:300px">${d.stamp}</b>
<div class="pix" data-m="glitch" style="--i:3;left:104px;top:590px;font-size:200px">${d.big}</div>
<div class="pix" data-m="rise" style="--i:5;left:112px;top:820px;font-size:92px">${d.small}</div>`};

const slideHTML=(d,n)=>`<section class="slide th-${d.th}" aria-label="Slide ${n}">${chrome(n,d)}${T[d.t](d,n)}</section>`;


/* ---------- design system (Y) ---------- */
const thumb=(d,n,sc)=>`<div class="thumb" style="width:${1920*sc}px;height:${1080*sc}px"><div style="transform:scale(${sc});transform-origin:0 0;width:1920px;height:1080px;position:relative">${slideHTML(d,n)}</div></div>`;
const COLORS=[['Signal blue','#1f2bff','Openers, jokes, sign-off. The machine voice.'],['Ink','#0b0b0c','Default ground for evidence and demos.'],['Paper','#e2e1dc','Light ground. Strips sit on it.'],['Orange','#ff5a14','Alarm. One accent per slide; statements.'],['Navy','#1c2031','Archive / intel: references and data.'],['Phosphor','#3dff5c','Only as a hard offset shadow on blue.'],['Kraft','#c9b497','Strip stock.'],['Steel','#a3a7ab','Strip stock.']];
const TYPE=[['Display / wide','Archivo 800 · wdth 125 · caps · lh .9 · 92–130px','hw','Rebuild',120],['Headline','Archivo 800 · wdth 100 · caps · 62–88px','hn','Metal in two days',72],['Strip / condensed','Archivo 800 · wdth 75 · vertical-rl','hc','System',96],['Pixel','Silkscreen 700 · phosphor offset .06em','pix','Get in line',72],['CRT','VT323 · windows and repeated lines · 34–54px','crt','I have a completely original idea',48],['Meta','JetBrains Mono 500–700 · caps · .16em tracking · 15–20px','meta2','File no. 05/29 // target: locked',20]];
const TPL=[['cover','T-01 Cover','Opener. Glyph band, title echoed as fading CRT lines, one giant sliced Helvetica word.',0],['about','T-02 About','Name in Helvetica, three numbered statements. Nothing else.',1],['pic','T-03 Picture','Meme, still or screenshot, full height, centered; several sit side by side. No text.',3],['layers','T-04 Exploded view','Three steps: one slab, the slab bursts into labelled line-art layers, then each layer shows its cost.',8],['data','T-06 Data','Real chart, full width, source as one tag. Step 2 adds a hand-drawn curve.',11],['shots','T-11 Shot grid','Title + up to five screenshots, first one large.',13],['split','T-12 Split','Title, short numbered points, screenshots on the right.',20],['gal','T-13 Gallery','Title, one row of points, screenshots filling the rest.',23],['tk','T-14 Takeaway','Step: grows out of the strip, previous one returns.',29],['statement','T-09 Statement','One big claim. Optional struck chips.',2],['thanks','T-10 Thank you','Glyph band, giant Thank you, Q&A.',32]];
const MOTION=[['slam','420ms','cubic-bezier(.2,.9,0,1)','Headlines. Scale 1.12→1, blur 6→0.','<b class="hn" style="font-size:64px">Slam</b>','ink'],['glitch','560ms','linear, sliced','Hero word / numbers. Clip slices + RGB split.','<b class="pix" style="font-size:56px">Glitch</b>','blue'],['type','600ms','steps(24)','Kickers, labels, ribbons. Left→right.','<span class="k">Log 09 // OCaml</span>','ink'],['rise','520ms','cubic-bezier(.16,1,.3,1)','Panels, rows, strips. 40px up + fade.','<div class="row" style="width:320px;height:70px"><i>L0</i><span>Rise</span></div>','paper'],['flick','360ms','steps(1)','Glyph fields, repeated lines, marks.','<span class="crt" style="font-size:44px">flick flick flick</span>','blue'],['wipe','1200ms','cubic-bezier(.16,1,.3,1)','Charts and curves. Clip from the left.','<svg width="320" height="120" viewBox="0 0 320 120" class="chart"><path class="ca" d="M10 110Q220 105 310 10"/><path class="cb" d="M10 116Q220 112 310 40"/></svg>','navy']];
const comp=(th,html,label)=>`<figure><div class="comp th-${th}">${html}</div><figcaption>${label}</figcaption></figure>`;

export const designSystemHTML = () => `<div class="ds">
<header class="ds-head"><div><p class="k" style="--acc:var(--orange)">Rebuild.stack / v1 / DevFest 2026</p><h1 class="hw sig" style="--signal:var(--orange)">Design<br>system</h1></div><p class="meta">Scroll ↓ · Y or Esc to close<br>Click a template to open it</p></header>
<section><h2>00 — Principles</h2><div class="grid" style="--min:340px">
<div class="pr"><b>Cut until it hurts.</b>One idea per slide. No decoration that does not carry meaning: no fake serials, barcodes or coordinates.</div>
<div class="pr"><b>Four grounds, one job each.</b>Blue = machine voice. Ink/paper = evidence. Orange = statement. Navy = archive.</div>
<div class="pr"><b>No captions.</b>The slide shows, the speaker explains. Anything explanatory lives in the notes (N). Exception: citations on data slides.</div>
<div class="pr"><b>One hero motion per slide.</b>Slam or glitch, never both. Everything else rises or types in behind it.</div></div></section>
<section><h2>01 — Color</h2><div class="grid" style="--min:180px">${COLORS.map(([n,h,u])=>`<div class="sw"><i style="background:${h}"></i><div><b>${n}</b>${h}<br><span>${u}</span></div></div>`).join('')}</div>
<div class="grid" style="--min:280px;margin-top:20px">${['blue','ink','paper','orange','navy'].map(t=>`<div class="comp th-${t}" style="justify-items:start;align-content:end;min-height:170px"><span class="k">th-${t}</span><b class="hn" style="font-size:44px">Aa 01</b></div>`).join('')}</div></section>
<section><h2>02 — Type</h2>${TYPE.map(([n,s,c,ex,fs])=>`<div class="spec"><div><b>${n}</b><small>${s}</small></div><div class="${c}" style="font-size:${fs}px;line-height:1">${ex}</div></div>`).join('')}</section>
<section><h2>03 — Grid</h2><svg viewBox="0 0 1920 1080" class="gridviz">${Array.from({length:12},(_,j)=>`<rect x="${120+j*143.33}" y="100" width="103.33" height="884"/>`).join('')}<path d="M0 100H1920M0 984H1920"/><text x="120" y="70">1920 × 1080 · margins 120 · 12 cols · gutter 40 · rules at y100 / y984 · content 150→960</text><text x="120" y="1040">Chrome: none. The counter lives in the bottom-edge controls.</text></svg></section>
<section><h2>04 — Components</h2><div class="grid" style="--min:360px">
${comp('ink','<span class="k">Log 09 // OCaml · SDL</span>','Kicker — square bullet in accent')}
${comp('blue','<div class="win" style="width:330px"><div class="win-bar"><span>idea.txt</span><b>×</b></div><div class="win-body">Hello<span class="caret"></span></div></div>','Window — bevel chrome, blinking cursor')}
${comp('blue','<pre class="gf" data-r="7" data-c="34" style="height:150px;margin:0"></pre>','Glyph field — inverted words, live flicker')}
${comp('blue','<b class="stamp" style="font-size:80px">Q&A</b>','Stamp — orange, rotated −8°')}
${comp('ink','<div class="xs"><b class="x" style="font-size:26px;padding:10px 16px">React</b><b class="x" style="font-size:26px;padding:10px 16px">Postgres</b></div>','Struck chip — rejected defaults')}
${comp('orange','<div class="ticks" style="width:320px;grid-template-columns:repeat(8,1fr)">'+Array.from({length:8},(_,x)=>`<i class="${x<3?'p':x===3?'c':''}">${pad(x+1)}</i>`).join('')+'</div>','Ribbon — past / current / next')}
${comp('paper','<div class="strip s-kraft" style="height:330px;grid-template-rows:1fr auto;width:150px"><div class="strip-w"><span style="font-size:80px">Kit</span></div><div class="strip-tag" style="font-size:20px">Rev. A</div></div>','Strip — ink / kraft / steel / white stock')}
</div></section>
<section><h2>05 — Slide templates</h2><div class="grid" style="--min:480px">${TPL.map(([t,name,use,ix])=>`<div class="tpl" data-go="${ix}">${thumb(S[ix],ix+1,.25)}<p><b>${name}</b> · used ${S.filter(d=>d.t===t).length}×<br>${use}</p></div>`).join('')}</div>
<h3 class="hn" style="margin-top:60px">Grounds on one template</h3><div class="grid" style="--min:300px">${['ink','paper','blue','orange'].map(th=>`<div class="tpl" data-go="22">${thumb({...S[22],th},23,.15625)}<p><b>T-07 · th-${th}</b></p></div>`).join('')}</div></section>
<section><h2>06 — Motion</h2><div class="grid" style="--min:340px">${MOTION.map(([n,dur,ease,use,el,th])=>`<div class="mcard"><div class="mdemo on th-${th}">${el.replace(/^<(\w+)/,`<$1 data-m="${n}"`)}</div><p><b>${n}</b> · ${dur} · <code>${ease}</code><br>${use}</p></div>`).join('')}</div>
<div class="grid rules" style="--min:340px;margin-top:30px"><div><b>Choreography</b>Enter only, no exits. Delay = 80ms + 70ms × order (--i). Kicker types, headline lands, panels rise.</div><div><b>Ambient</b>Glyph fields mutate every 140ms on the live slide only. Cursors blink 1s steps(1). Streaks scroll 3.2s steps(8).</div><div><b>Restraint</b>One hero (slam or glitch) per slide. Under prefers-reduced-motion everything cuts.</div></div></section>
<section><h2>07 — Controls</h2><div class="grid keys" style="--min:220px"><div><kbd>→</kbd><kbd>Space</kbd>Next</div><div><kbd>←</kbd>Previous</div><div><kbd>Y</kbd>Design system</div><div><kbd>N</kbd>Speaker notes</div><div><kbd>F</kbd>Fullscreen</div><div><kbd>↓ edge</kbd>Move the mouse to the bottom to show controls</div></div></section>
</div>`;

/* ---------- glyph fields ---------- */
function gfInit(el,seed){const R=+el.dataset.r,C=+el.dataset.c,r=rng(seed);el._g=Array.from({length:R},()=>{const row=Array.from({length:C},()=>[r()<.5?' ':CH[r()*CH.length|0],0]);if(r()<.65){const w=WORDS[r()*WORDS.length|0],at=r()*(C-w.length)|0;for(let x=0;x<w.length;x++)row[at+x]=[w[x],1]}return row});el._r=r;gfPaint(el)}
const gfPaint=el=>{el.innerHTML=el._g.map(row=>row.map(([c,inv])=>inv?`<b>${esc(c)}</b>`:esc(c)).join('')).join('\n')};

/** One 140 ms mutation of a glyph field, as in the standalone deck. */
const gfTick = el => {for(let x=0;x<24;x++){const row=el._g[el._r()*el._g.length|0],c=row[el._r()*row.length|0];if(!c[1])c[0]=el._r()<.5?' ':CH[el._r()*CH.length|0]}gfPaint(el)};
export { S, slideHTML, drawMods, gfInit, gfTick };
