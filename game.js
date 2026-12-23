{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,INK='#2b1a24';
const esc=s=>String(s).replace(/[&<>"']/g,m=>'&#'+m.charCodeAt(0)+';');
const make=(w,h)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a};
const noise=n=>{const s=Math.sin(n*127.1)*43758.5;return s-Math.floor(s)};
const shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ---------- pixel ---------- */
// menggambar datar, lalu diberi garis tepi gelap otomatis
function art(w,h,fn,ink=INK){const b=make(w+2,h+2),x=b.getContext('2d');x.translate(1,1);
  const R=(c,a,y,q,r)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(y),Math.round(q),Math.round(r))};
  R.disc=(c,cx,cy,r,ry=r)=>{for(let j=-ry;j<ry;j++){const q=Math.round(r*Math.sqrt(1-((j+.5)/ry)**2));R(c,cx-q,cy+j,q*2,1)}};
  fn(R,x);const s=make(w+2,h+2),y=s.getContext('2d');y.drawImage(b,0,0);y.globalCompositeOperation='source-in';y.fillStyle=ink;y.fillRect(0,0,w+2,h+2);
  const o=make(w+2,h+2),z=o.getContext('2d');for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])z.drawImage(s,i,j);z.drawImage(b,0,0);return o}
// orang, 22x42 piksel, menghadap kanan. langkah = 0 berdiri, 1 melangkah
const human=(o,kind,step)=>art(22,42,R=>{const H=o.rambut,S=o.kulit,B=o.baju,dk=tone(B,-28),hd=tone(H,22),shoe='#5a2f3a',hij=kind==='hijab',man=kind==='pria',a=step?2:0;
  if(kind==='rambut'){R.disc(H,10,10,9,10);R(H,1,10,6,11);R(H,2,21,4,1);R(H,17,10,3,10)}
  if(man){const J=o.celana||'#4674ad',jd=tone(J,-30);R(J,7,29,9,4);R(J,7-a,32,4,8);R(J,12+a,32,4,8);R(jd,7-a,32,1,7);R(jd,12+a,32,1,7);R(tone(J,30),7-a,38,4,1);R(tone(J,30),12+a,38,4,1);R(shoe,7-a,39,5,3);R(shoe,12+a,39,5,3);R(B,6,19,11,11);R(tone(B,24),6,19,1,11);R(tone(B,24),16,19,1,11);R(tone(B,34),10,19,4,1)}
  else{const lo=hij?39:36;if(!hij){R(S,8-a,35,3,5);R(S,13+a,35,3,5)}R(shoe,7-a,39,5,3);R(shoe,12+a,39,5,3);R(B,7,19,10,10);for(let i=24;i<lo+1;i++){const f=(i-24)*.2;R(B,6-f,i,12+f*2,1)}R(dk,7,22,1,lo-22);R(dk,13,29,1,lo-29);R(tone(B,34),4,lo,16,1);if(o.bunga)for(const[x,y]of[[10,21],[14,24],[9,26],[12,29],[7,31],[16,31],[10,34],[14,35]]){R(o.bunga,x,y,2,2);R('#ffd23e',x+1,y,1,1)}}
  R(man?B:hij?B:B,4,20,3,hij?10:5);R(S,4,hij?30:25,3,hij?2:6);R(B,16,20,3,hij?10:5);R(S,16,hij?30:25,3,hij?2:6);
  if(kind==='rambut'){R(S,4,20,3,11);R(S,16,20,3,11);R(S,6,19,11,2);R(B,8,19,2,2);R(B,14,19,2,2)} // daster tanpa lengan
  if(!hij)R(S,10,17,4,3);
  if(hij){R.disc(H,11,10,9,10);R(H,5,16,13,8);R(tone(H,-22),6,22,11,2);R.disc(S,12,11,6,6)}
  else{R.disc(S,12,11,7,7);if(man){R.disc(H,11,6,8,6);R(H,3,6,4,8);R(S,8,8,11,5);R(H,8,7,4,2);R(S,5,12,2,3);R(hd,9,2,6,1)}else{R.disc(H,11,6,9,6);R(H,2,6,5,12);R(S,8,9,11,4);R(H,8,8,4,2);R(hd,7,2,6,1);R(hd,4,5,2,3)}}
  R(INK,10,11,2,3);R(INK,15,11,2,3);R('#fff',10,11,1,1);R('#fff',15,11,1,1);R('#ee9088',8,14,2,1);R('#ee9088',17,14,1,1);R('#a8434f',12,15,3,1)});
const tone=(h,k)=>'rgb('+[1,3,5].map(i=>clamp(parseInt(h.slice(i,i+2),16)+k,0,255)|0).join()+')';
const HER=[0,1].map(q=>human(ISI.istri,ISI.istri.gaya==='hijab'?'hijab':'rambut',q)),HIM=[0,1].map(q=>human(ISI.suami,'pria',q));

/* lukisan kastil: angka = warna */
const PCOL=['','#a8daee','#8b8fc4','#f7ead0','#c0485c','#f6a5c0','#8cc063','#4a8fcb','#8a5a3a'],PN=[1,2,3,4,5,6,7,8],PRE=13;
const PIC=["1111111111111111111111", "1111111111141111111111", "1111131111444111111411", "1111333114444411114441", "1112222211333131144444", "1555522221333333113331", "5555555222383323233331", "5555555522333333333831", "5555555522333333333331", "5555555222333338333331", "2588855222333388833331", "6888666666688886666666", "6688677778888888877777", "6688777888877778888777", "6688777887777777788777", "7788777877777777778777", "6666665666666566666666", "6566666665666666656666"];
function paint(R,ox,oy,s,full=true){PIC.forEach((r,j)=>[...r].forEach((q,i)=>{for(let a=0;a<4;a++)R(full||(i+j)<PRE?tone(PCOL[q],(noise(i*7+j*31+a*3)-.5)*38):(i+j)%2?'#eee3cc':'#e2d5ba',ox+i*s+(a%2)*s/2,oy+j*s+(a>>1)*s/2,s/2,s/2)}))}

/* barang. b = masih rusak, v = varian */
const SOFA=[['#d9708a','#b84f6c'],['#4f9aa3','#35747d'],['#e0a04a','#b87a2c'],['#7f78b8','#5c5590']];
const D={
 lampu:[18,46,(R,b,v)=>{R('#8a5a3a',8,14,2,29);R('#6b4028',4,43,10,3);const on=!b&&!v;for(let i=0;i<13;i++)R(on?'#ffe08a':'#c9b7a4',5-i*.35,2+i,8+i*.7,1);R(on?'#fff6cf':'#ddcfbf',6,3,3,11);if(b){R('#c93a60',12,30,2,2);R('#c93a60',14,32,2,2);R('#3f70ad',12,35,4,2)}}],
 kulkas:[30,54,(R,b)=>{R('#7fb8bd',0,0,30,52);R('#a5d6d6',0,0,24,52);R('#d3efec',2,2,4,14);R('#d3efec',2,22,4,26);R(INK,0,18,30,1);R('#fff',20,8,2,7);R('#fff',20,24,2,10);R('#4d7d83',3,52,5,2);R('#4d7d83',22,52,5,2);if(b){R('#f7efd9',8,22,14,28);R('#d9764f',9,26,7,5);R('#7fae5a',14,33,6,6);R('#c93a60',9,42,9,6);R('#7fae5a',26,46,7,6)}else{R('#ffd23e',9,6,5,5);R('#ec8fb0',10,28,6,7);R('#fff',12,30,2,2)}}],
 cucian:[36,42,(R,b,v)=>{R('#8b9aa8',17,2,4,38);R('#c3ccd6',17,2,2,38);R('#8b9aa8',17,4,12,4);R('#c3ccd6',17,4,12,2);R('#8b9aa8',26,6,3,5);R('#c93a60',16,0,6,2);if(!b)R('#7fc4e0',26+v%2,11,2,13);
  R('#7ab8c8',0,24,36,4);for(let i=0;i<13;i++)R(i<3?'#4f93a6':'#5fa5b8',1+i*.35,28+i,34-i*.7,1);R('#a9dbe6',3,29,3,9);
  if(b){R('#c93a60',4,20,9,5);R('#ffd23e',11,21,7,4);R('#7fc4e0',28,40,8,2)}else{R('#ec8fb0',3,19,7,6);R('#ffd23e',9,20,6,5);for(let i=0;i<7;i++)R.disc('#fff',4+i*5,24-(i*3+v)%4,3)}}],
 bingkai:[36,30,(R,b)=>{R('#a8734c',0,0,36,30);R('#c9946a',0,0,36,2);R('#c9946a',0,0,2,30);R('#8a5a3a',0,28,36,2);R('#fffaf0',3,3,30,24);
  if(b){R('#e2d5ba',5,5,26,20);for(const[x,y]of[[5,5],[23,5],[14,12],[5,19]])R('#a9d5d6',x,y,8,6);R('#c9bb9e',13,5,1,20);R('#c9bb9e',22,5,1,20);R('#c9bb9e',5,11,26,1);R('#c9bb9e',5,18,26,1)}
  else{R('#a9d5d6',5,5,26,20);const f=(o,x,l)=>{R(o.rambut,x,8,9,l);R(o.kulit,x+1,11,7,6);R(o.rambut,x+1,10,7,2);R(INK,x+2,13,1,2);R(INK,x+5,13,1,2);R(o.baju,x-1,18,11,7)};f(ISI.istri,8,11);f(ISI.suami,19,6);R('#e8476a',17,6,1,1);R('#e8476a',19,6,1,1);R('#e8476a',17,7,3,1);R('#e8476a',18,8,1,1)}}],
 ac:[46,18,(R,b,v)=>{R('#f4f8fb',0,0,46,17);R('#fff',0,0,46,3);R('#d3dde6',0,12,46,5);R('#8b9aa8',4,12,38,1);R('#6d7c8a',5,14,36,2);R(b||v%2?'#b04a4a':'#5fc46a',40,8,3,2);R('#9fb4c4',4,5,8,2);if(b){R('#a08a6c',14,3,9,5);R('#b9a585',20,5,8,5);R('#a08a6c',4,10,7,4);R('#b9a585',30,9,8,5)}}],
 lukisan:[50,42,(R,b)=>{R('#d9a441',0,0,50,42);R('#a8772a',0,39,50,3);R('#a8772a',47,0,3,42);R('#f7efd9',2,2,46,38);paint(R,3,3,2,!b)}],
 dapur:[78,36,(R,b,v)=>{if(b)for(let i=0;i<4;i++){R(i%2?'#8fb7d6':'#fff',26+(i%2)*2,2-i*3,17,2);R('#a08a6c',30+i*2,2-i*3,4,1);R('#c3ccd6',29+(i%2)*2,4-i*3,11,1)}R('#b9825a',0,8,78,26);R('#d9a878',0,8,78,2);R('#f2e4cf',0,5,78,4);for(const x of[2,28]){R('#c9946a',x,12,22,19);R('#8a5a3a',x+18,19,2,5)}R('#8fa3b5',6,4,20,3);R('#c7d3de',17,-1,2,6);R('#c7d3de',12,-1,6,2);R('#4a4f5e',52,6,24,28);R('#6d7488',52,6,24,3);R('#2c303b',55,16,18,13);R(v%2?'#f0a040':'#4a4f5e',57,18,14,9);R('#c93a60',56,11,3,2);R('#c93a60',62,11,3,2);R('#c4577a',56,0,16,5);R('#e88aa5',56,0,16,2)}],
 kasur:[72,36,(R)=>{const f='#6f7682',m='#a4abb7',l='#c3c9d2';R(f,0,2,6,33);R('#8c939f',0,2,6,2);R(f,67,17,5,18);R('#8c939f',67,17,5,2);R(m,6,17,61,8);R(l,6,17,61,2);R(f,6,25,61,6);R('#8c939f',6,25,61,1);
  R('#fff',8,10,16,8);R('#dfe5ee',8,16,16,2);R('#fff',28,14,40,15);R('#f1f4f9',28,14,6,13);R('#d5dce8',33,15,1,12);for(const[x,h]of[[42,9],[52,11],[61,8]])R('#dfe5ee',x,18,1,h);R('#d5dce8',28,28,40,1)}],
 karpet:[70,16,(R,b,v)=>{const[a,q]=SOFA[(v+2)%4];R.disc(a,35,8,35,8);R.disc('#fff3e0',35,8,28,6);R.disc(q,35,8,21,4)}],
 meja:[48,26,(R,b,v)=>{R('#8a5a3a',5,8,4,18);R('#8a5a3a',39,8,4,18);R('#c9946a',0,4,48,5);R(['#fff','#f7b9c6','#bfe0e6'][v%3],6,3,36,9);for(let i=0;i<6;i++)R(['#c93a60','#c93a60','#3f70ad'][v%3],8+i*6,9,3,2)}],
 vas:[12,20,(R,b,v)=>{R('#4f9aa3',3,11,6,9);R('#7fc4cb',3,11,2,9);R('#4b8a52',5,5,1,7);R('#4b8a52',8,6,1,6);R('#4b8a52',2,7,1,5);const c=['#ec8fb0','#ffd23e','#b39ae0'][v%3];R(c,3,1,5,5);R(c,7,4,4,4);R(c,0,4,4,4);R('#fff',5,3,1,1)}],
 keranjang:[24,22,(R)=>{R('#d9a15c',2,9,20,13);for(let i=0;i<5;i++)R('#b07a3c',2+i*4,9,2,13);R('#e8bd82',1,8,22,3);R('#ec8fb0',4,3,9,6);R('#7fb0d4',11,1,8,8);R('#fff',7,5,5,4)}],
 bantal:[16,13,(R,b,v)=>{const[a,q]=SOFA[(v+2)%4];R(a,1,1,14,11);R(a,0,0,3,3);R(a,13,0,3,3);R(a,0,10,3,3);R(a,13,10,3,3);R(q,3,9,11,2);R('#fff',7,5,2,2)}],
 lemari:[34,50,(R,b,v)=>{const on=!(v%2);
  for(let i=0;i<9;i++)R(on?'#ffe08a':'#d8cdbf',12-i*.4,i,10+i*.8,1);R(on?'#fff6cf':'#ebe3d8',13,1,3,7);R('#8b9aa8',16,9,2,5);R('#6d7c8a',13,14,8,2);
  R('#a8734c',0,16,34,31);R('#d3a273',0,16,34,3);R('#8a5a3a',0,19,34,1);
  const laci=(x,y,w,h)=>{R('#8a5a3a',x,y,w,h);R('#c9946a',x,y,w-1,h-1);R('#deb184',x,y,w-1,1);const g=w>20?10:5;R('#ffd23e',Math.round(x+(w-g)/2),y+3,g,2)};
  laci(2,21,14,8);laci(18,21,14,8);laci(2,30,30,8);laci(2,39,30,8);R('#6b4028',2,47,4,3);R('#6b4028',28,47,4,3)}],
 komputer:[48,46,(R,b,v)=>{R('#e6eaf0',2,30,4,16);R('#c3cad6',5,30,1,16);R('#e6eaf0',42,30,4,16);R('#c3cad6',45,30,1,16);R('#d3d9e3',6,31,36,4);R('#fff',0,27,48,4);R('#d3d9e3',0,30,48,1);
  R('#23232b',1,4,30,19);R('#3a3a45',1,22,30,1);R('#23232b',14,23,4,3);R('#23232b',10,25,12,2);if(v%2)R('#11131a',3,6,26,15);else{R('#8fc7e8',3,6,26,8);R('#ffd9a0',3,11,26,3);R('#5fa35f',3,13,26,2);R('#3f70ad',3,15,26,6);R('#ec8fb0',7,17,4,2);R('#ec8fb0',19,18,5,2);R('#ffe28a',22,8,3,3)}
  R('#1b1b21',34,3,13,24);R('#3a3a45',35,4,1,22);R('#e02f3f',34,3,13,1);R('#e02f3f',46,3,1,24);R('#e02f3f',37,3,1,24);R('#e02f3f',34,26,13,1);for(const y of[7,16]){R('#e02f3f',39,y,6,6);R('#1b1b21',40,y+1,4,4);R(v%2?'#5a2028':'#ff6b75',41,y+2,2,2)}}],
 jam:[18,18,(R)=>{R.disc('#c93a60',9,9,9);R.disc('#fff',9,9,7);R(INK,8,4,2,6);R(INK,9,9,5,1);R('#c93a60',8,8,2,2)}],
 uyu:[21,13,(R)=>{const b='#62ace0',d='#3f86bd';R(b,14,5,4,4);R(b,17,2,2,5);R(b,18,0,3,4);R(d,17,7,4,2);R.disc(b,9,7,8,5);R.disc(b,5,5,5,5);R.disc('#fff',8,10,7,2);R('#fff',1,8,13,2);R(b,1,7,14,1);R('#b4dcf5',3,1,4,1);R(INK,4,5,2,2);R('#fff',4,5,1,1);R('#f39ab0',2,7,2,1);R(d,9,8,4,2)},'#24507a'],
 tumblr:[140,14,(R)=>{for(let i=0;i<140;i++)R('#4a3a44',i,Math.sin(i/28*3.1416)**2*6,1,1);for(let i=0;i<14;i++){const x=5+i*10;R(['#ffd23e','#ec8fb0','#7fc4e0','#a9c95c'][i%4],x-1,1+Math.sin(x/28*3.1416)**2*6,3,5)}}],
 easel:[26,42,(R)=>{R('#a8734c',12,0,2,8);R('#a8734c',3,26,2,16);R('#a8734c',21,26,2,16);R('#8a5a3a',12,26,2,12);R('#c9946a',1,27,24,3);R('#fff',2,6,22,20);R('#bfe0f0',3,7,20,8);R('#7ab35c',3,15,20,4);R('#3f70ad',3,18,20,7);R('#ec8fb0',7,20,4,2);R('#ec8fb0',15,22,4,2);R('#ffd23e',16,8,4,4)}],
 bendera:[140,16,(R)=>{for(let i=0;i<140;i++)R('#4a3a44',i,Math.sin(i/140*3.1416)*4,1,1);for(let i=0;i<10;i++){const x=4+i*14,y=1+Math.sin(x/140*3.1416)*4;for(let j=0;j<9;j++)R(['#c93a60','#ffd23e','#4f9aa3','#fff'][i%4],x+j/2,y+j,9-j,1)}}]
};
const cache={};const sprite=(k,b,v)=>cache[k+!!b+v]=cache[k+!!b+v]||art(D[k][0],D[k][1],(R,x)=>D[k][2](R,b,v,x),D[k][3]);

/* ---------- keadaan ---------- */
const JOB={lampu:'Lampu',kulkas:'Kulkas',dapur:'Piring',cucian:'Keran',bingkai:'Foto',ac:'AC',lukisan:'Lukisan'},JK=Object.keys(JOB);
const WALLK=new Set(['bingkai','ac','lukisan','jam','tumblr','bendera']),SMALL=new Set(['vas','bantal','uyu']);
const START={kasur:[0,23,108],ac:[0,128,36],lampu:[0,2,100],lukisan:[0,32,60],dapur:[1,8,100],kulkas:[1,96,102],cucian:[1,136,106],bingkai:[1,36,52]};
const GIVE={lampu:{karpet:[0,54,124],komputer:[0,96,103]},kulkas:{meja:[1,60,124],vas:[1,78,102]},cucian:{keranjang:[1,154,125],bantal:[0,42,90]},bingkai:{lemari:[0,145,100]},dapur:{jam:[1,80,42]},ac:{uyu:[0,66,88],tumblr:[0,20,16]},lukisan:{easel:[0,3,123],bendera:[1,20,17]}};
const RW=180,RH=128,FL=88;
const fresh=()=>({fixed:[],kuas:[],wall:0,items:Object.entries(START).map(([k,[r,x,y]])=>({k,r,x,y,v:0}))});
let S=fresh();try{const o=JSON.parse(localStorage.getItem('kado-rumah'));if(o&&o.items&&o.fixed)S=o}catch{}
// simpanan versi sebelumnya (masih ada TV dan mesin cuci): barang yang berubah dikembalikan ke posisi awal
if(S.items.some(i=>i.k==='tv')){S.fixed=S.fixed.map(k=>({tv:'ac',mesin:'cucian'})[k]||k);S.items=S.items.filter(i=>!['lemari','lukisan'].includes(i.k))}
if(S.items.some(i=>i.k==='sofa'))S.items=S.items.filter(i=>!['lampu','karpet','bantal','uyu','lemari','easel'].includes(i.k));
if(S.items.some(i=>i.k==='piring')){S.fixed=S.fixed.map(k=>k==='piring'?'bingkai':k);S.items=S.items.filter(i=>!['lukisan','jam'].includes(i.k))}
{const add=(n,[r,x,y])=>{if(!S.items.some(i=>i.k===n))S.items.push({k:n,r,x,y,v:0})};S.items=S.items.filter(i=>D[i.k]);for(const n in START)add(n,START[n]);for(const j of S.fixed)for(const n in GIVE[j])add(n,GIVE[j][n])}
S.kuas=S.kuas||[];
const save=()=>{try{localStorage.setItem('kado-rumah',JSON.stringify(S))}catch{}};
const has=k=>S.fixed.includes(k),broken=k=>k in JOB&&!has(k),it=k=>S.items.find(i=>i.k===k);
let mode='title',time=0,k=1,VW=300,VH=300,O=[[0,0],[0,0]],wide=false,drag=null,bits=[],dim=has('lampu')?0:1,blow=0,blowing=false,lit=true,night=0;
const WALLS=[['#f3c9b5','#eebba4','#a9cfd2','#9bc3c7'],['#bcd8b4','#adcca4','#f4dc9d','#ecd08a'],['#c5c2e4','#b7b3dc','#f5bfcb','#efafbe'],['#f7e2b8','#f0d6a2','#e8a98f','#df9b80'],['#9cc7d8','#8dbbce','#f6ead4','#ecdcc0']];
const ppl=[{s:HER,r:0,x:104,t:104,y:119,w:0},{s:HIM,r:1,x:70,t:70,y:116,w:2}];

/* ---------- gambar ---------- */
const cv=$('cv'),c=cv.getContext('2d');
const R=(q,a,b,w,h)=>{c.fillStyle=q;c.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h))};
function fit(){const r=$('stage').getBoundingClientRect(),d=Math.min(devicePixelRatio||1,3);if(r.width<2||r.height<2)return;
  cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);wide=r.width>r.height*1.05;
  k=Math.max(1,Math.floor(Math.min(r.width/(wide?RW*2+22:RW+6),r.height/(wide?RH+72:RH*2+66))*d));VW=cv.width/k;VH=cv.height/k;
  const hw=wide?RW*2+4:RW,hh=wide?RH:RH*2+4,x=Math.round((VW-hw)/2),y=Math.round((VH-hh-52)*.6+42);O=wide?[[x,y],[x+RW+4,y]]:[[x,y],[x,y+RH+4]]}
const ro=new ResizeObserver(fit);ro.observe($('stage'));
function room(i){const[x,y]=O[i],w=WALLS[S.wall%5],a=w[i*2],b=w[i*2+1];
  R(a,x,y,RW,FL);if(i)for(let q=0;q<RW;q+=12)for(let j=0;j<FL;j+=12)R(b,x+q+((j/12)%2)*6+2,y+j+4,3,3);else for(let q=6;q<RW;q+=16)R(b,x+q,y,8,FL);
  R('#fff6e8',x,y+FL-5,RW,5);R('#d9c3aa',x,y+FL-1,RW,1);
  if(i){R('#e9dcc8',x,y+FL,RW,RH-FL);for(let q=0;q<RW;q+=10)for(let j=0;j<4;j++)if((q/10+j)%2)R('#c9d6cf',x+q,y+FL+j*10,10,10)}
  else{R('#c08a5c',x,y+FL,RW,RH-FL);for(let j=0;j<5;j++){R('#a87248',x,y+FL+j*8,RW,1);for(let q=0;q<5;q++)R('#a87248',x+(q*43+j*19)%RW,y+FL+j*8,1,8)}}
  const wx=x+(i?146:86),wy=y+22;R(INK,wx-1,wy-1,30,34);R('#fff',wx,wy,28,32);R(night>.5?'#24365f':'#8fd0e6',wx+3,wy+3,22,26);if(night>.5){R('#fff',wx+7,wy+8,1,1);R('#fff',wx+18,wy+6,1,1);R('#fff3cf',wx+15,wy+12,5,5)}else{R('#fff',wx+6,wy+8,9,3);R('#7ab35c',wx+3,wy+23,22,6)}R('#fff',wx+13,wy+3,2,26);R('#fff',wx+3,wy+15,22,2);R('#c9a98c',wx-3,wy+32,34,3)}
let bg=null,bgKey='';
function world(){const key=[VW,VH,k,S.wall,night>.5,wide].join();
  if(key!==bgKey){bgKey=key;house();bg=bg||make(1,1);bg.width=cv.width;bg.height=cv.height;bg.getContext('2d').drawImage(cv,0,0)}
  else{c.setTransform(1,0,0,1,0,0);c.drawImage(bg,0,0);c.setTransform(k,0,0,k,0,0)}}
function house(){
  R('#8fd0e6',0,0,VW,VH);R('#b5e1ec',0,VH*.35,VW,VH);R('#d9f0ee',0,VH*.62,VW,VH);
  for(let i=0;i<6;i++){const s=VW+60,x=((noise(i+3)*s)%s)-40,y=10+noise(i+20)*VH*.45;R('#fff',x,y,30,7);R('#fff',x+7,y-5,15,6)}
  const[x,y]=O[0],hw=wide?RW*2+4:RW,hh=wide?RH:RH*2+4,g=y+hh;
  for(let i=0;i<VW;i+=2)R('#7cb866',i,g-20-9*Math.sin(i*.03)-4*Math.sin(i*.09),2,60);
  R('#5a9a4c',0,g,VW,VH);R('#74b45e',0,g,VW,2);for(let i=0;i<VW/9;i++){R('#48843d',i*9+noise(i)*6,g+7+noise(i+9)*30,2,2);if(noise(i+4)>.6)R(['#fff','#ffd23e','#ec8fb0'][i%3],i*9,g+5+noise(i)*20,3,3)}
  R('#8a4b3c',x+hw*.72,y-46,18,40);R('#6b3529',x+hw*.72+12,y-46,6,40);R('#d9c3aa',x+hw*.72-2,y-49,22,5);
  const rh=36;for(let i=0;i<rh;i++){const o=i*(wide?1.1:.9)-9;R(i%6===5?'#8f3148':'#bd4259',x+o,y-3-i,hw-o*2,1)}
  for(let j=0;j<6;j++)for(let i=0;i<hw/13;i++){const o=(j*6)*(wide?1.1:.9);if(i*13+(j%2)*6>o&&i*13+(j%2)*6<hw-o)R('#a83a50',x+i*13+(j%2)*6,y-8-j*6,1,5)}
  R(INK,x-4,y-4,hw+8,hh+8);R('#f2dcc0',x-3,y-3,hw+6,hh+6);R(INK,x-1,y-1,hw+2,hh+2);room(0);room(1);
}
function scene(all=true){
  c.setTransform(k,0,0,k,0,0);c.imageSmoothingEnabled=false;world();
  const list=[];
  S.items.forEach((i,z)=>{const[w,h]=D[i.k],on=drag&&(drag.i===i||drag.on.some(q=>q[0]===i));list.push({z:on?1e4+z+(SMALL.has(i.k)?100:0):i.k==='karpet'?-50:WALLK.has(i.k)?-100+z*.1:SMALL.has(i.k)?Math.max(i.y,under(i)?.y||0)+.5+z*.001:i.y,f(){
    const[ox,oy]=O[i.r],x=ox+i.x,y=oy+i.y-h,b=broken(i.k),bob=i.drop?-Math.abs(Math.sin(i.drop*9))*i.drop*14:0;
    if(!WALLK.has(i.k)&&!SMALL.has(i.k)&&i.k!=='karpet'){c.fillStyle='#2b1a2433';c.fillRect(Math.round(x+2),Math.round(oy+i.y-2),w-1,4)}
    const v=i.k==='cucian'&&!b&&!calm?Math.floor(time*9):i.v;c.drawImage(sprite(i.k,b,v%12),Math.round(x-1),Math.round(y-1+bob-(on?3:0)));
    if(i.k==='ac'&&!b&&!(i.v%2)&&!calm)for(let q=0;q<6;q++){const f=(time*.5+q*.37)%1;c.globalAlpha=(1-f)*.8;R('#fff',x+6+q*6,y+19+f*16,1,5)}c.globalAlpha=1;
    if(b&&all&&mode!=='title'){const q=calm?0:Math.round(Math.sin(time*4+x)*2),px=Math.round(x+w/2-8),py=Math.round(Math.max(oy+2,y-20)+q);R(INK,px-1,py-1,18,18);R('#ffd23e',px,py,16,16);R(INK,px+6,py+17,4,2);R(INK,px+7,py+3,3,6);R(INK,px+7,py+11,3,3)}
  }})});
  if(all)for(const p of ppl)list.push({z:p.y,f(){const[ox,oy]=O[p.r],mv=Math.abs(p.t-p.x)>1;c.save();c.translate(Math.round(ox+p.x),Math.round(oy+p.y-43-(p.h>0?Math.abs(Math.sin(p.h*9))*7:0)));if(p.t<p.x)c.scale(-1,1);c.fillStyle='#2b1a2433';c.fillRect(-9,41,18,3);c.drawImage(p.s[mv?Math.floor(time*6)%2:0],-12,0);c.restore()}});
  list.sort((a,b)=>a.z-b.z).forEach(q=>q.f());
  if(all&&mode!=='title')for(const q of kuasAda()){const x=O[q.r][0]+q.x,y=O[q.r][1]+q.y;for(let i=0;i<12;i++)R(INK,x+i-1,y-i-1,4,4);for(let i=0;i<12;i++)R(i<3?'#e8476a':i<5?'#d3dde6':'#ffd23e',x+i,y-i,2,2);if(calm||Math.sin(time*4+q.i)>.2){R('#fff',x+13,y-3,1,5);R('#fff',x+11,y-1,5,1)}}
  const lamp=it('lampu'),on=has('lampu')&&!(lamp.v%2);
  if(dim>.01){c.globalAlpha=(mode==='title'?.3:.5)*dim;for(const[x,y]of O)R('#1d2546',x,y,RW,RH);c.globalAlpha=1}
  if(on&&(night>0||dim>.01)){const[ox,oy]=O[lamp.r];c.globalAlpha=.16;for(const r of[44,30,18])for(let j=-r;j<r;j++){const w=Math.sqrt(r*r-j*j),y=oy+lamp.y-36+j,x0=clamp(ox+lamp.x+9-w,ox,ox+RW),x1=clamp(ox+lamp.x+9+w,ox,ox+RW);if(y>oy&&y<oy+RH)R('#ffdf8a',x0,y,x1-x0,1)}c.globalAlpha=1}
  for(const b of bits)bit(b);
}
function cake(){
  c.globalAlpha=.62*night;R('#141a3a',0,0,VW,VH);c.globalAlpha=1;
  const mx=wide?Math.round(VW/2):O[1][0]+RW/2,b=O[1][1]+RH-6,t=b-22,n=lit?5-Math.floor(blow*5+.001):0;
  if(n){c.globalAlpha=.11;for(const r of[74,54,36])for(let j=-r;j<r;j++){const w=Math.sqrt(r*r-j*j);R('#ffd98a',mx-w,t-26+j,w*2,1)}c.globalAlpha=1}
  R(INK,mx-37,t-1,74,8);R('#fff',mx-36,t,72,6);for(let i=0;i<9;i++)R(i%2?'#c93a60':'#fff',mx-36+i*8,t+4,8,3);for(const x of[-32,28]){R(INK,mx+x-1,t+7,6,16);R('#8a5a3a',mx+x,t+7,4,15)}
  const tier=(y,w,h,a,q)=>{R(INK,mx-w/2-1,y-1,w+2,h+2);R(a,mx-w/2,y,w,h);R(q,mx+w/2-5,y,5,h);R('#fffaf0',mx-w/2,y,w,3);for(let i=0;i<Math.floor(w/6);i++)R('#fffaf0',mx-w/2+i*6+1,y+3,3,1+(i*5)%3)};
  R('#a9c3d6',mx-30,t-3,60,2);tier(t-16,50,13,'#f3dfa8','#d9bd78');tier(t-28,34,12,'#f8ebc4','#dfc88c');for(let i=0;i<6;i++)R('#c93a60',mx-21+i*8,t-7,3,3);
  for(let i=0;i<5;i++){const x=mx-13+i*6;R(i%2?'#4fc3c9':'#ec8fb0',x,t-37,2,9);if(i>=5-n){const w=calm?0:Math.round(Math.sin(time*11+i*2)*.6+(blowing?1:0));R('#f0862e',x-1+w,t-42,3,4);R('#ffe28a',x+w,t-41,1,3);R('#f0862e',x+w,t-44,1,2)}}
  c.drawImage(HER[0],mx-66,b-42);c.save();c.translate(mx+66,b-42);c.scale(-1,1);c.drawImage(HIM[0],0,0);c.restore();for(const q of bits)bit(q);
}
// kuas yang jatuh: muncul setelah reparasi j selesai
const KUAS=[{j:'lampu',r:0,x:134,y:112},{j:'dapur',r:1,x:16,y:112},{j:'kulkas',r:0,x:36,y:117},{j:'ac',r:1,x:158,y:50},{j:'bingkai',r:1,x:122,y:119}];
const kuasAda=()=>KUAS.map((q,i)=>({...q,i})).filter(q=>has(q.j)&&!S.kuas.includes(q.i));
const bit=b=>{const x=Math.round(b.x),y=Math.round(b.y);if(b.h){R(b.c,x-3,y-2,2,3);R(b.c,x+1,y-2,2,3);R(b.c,x-2,y-1,4,3);R(b.c,x-1,y+2,2,1)}else if(b.p){R(b.c,x,y,3,2);R('#fff',x,y,1,1)}else R(b.c,b.x,b.y,2,2)};
const hearts=(x,y,n=5)=>{for(let i=0;i<(calm?2:n);i++)bits.push({x:x+(Math.random()-.5)*22,y:y-Math.random()*8,vx:(Math.random()-.5)*10,vy:-18-Math.random()*14,g:0,l:1.3+Math.random()*.6,h:1,c:i%2?'#ff7d98':'#e8476a'})};
function burst(x,y,n,big){if(calm)n=4;for(let i=0;i<n;i++)bits.push({x,y,vx:(Math.random()-.5)*(big?200:90),vy:-Math.random()*(big?190:90)-15,l:big?4:1,c:['#ec4a6e','#ffd23e','#fff','#4fc3c9'][i%4]})}
function tick(dt){
  time+=dt;for(const b of bits){b.l-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=(b.g??140)*dt;if(b.p)b.x+=Math.sin(time*2+b.y*.06)*dt*14}bits=bits.filter(b=>b.l>0);
  for(const i of S.items){if(i.drop){i.drop=Math.max(0,i.drop-dt*1.3)}if(i.spin>0)i.spin-=dt}
  const lamp=it('lampu'),want=has('lampu')&&!(lamp.v%2)?0:1;dim+=(want-dim)*Math.min(1,dt*3);
  for(const p of ppl){if(p.h>0)p.h=Math.max(0,p.h-dt);if(mode!=='play'||calm&&!p.go){continue}if(p.go&&Math.abs(p.t-p.x)<=1){p.go=false;p.w=9;ppl[0].w=9;hearts((O[p.r][0]+(p.x+ppl[0].x)/2),O[p.r][1]+p.y-46,8);sfx.ok()}p.w-=dt;if(p.w<0){p.w=4+Math.random()*7;p.t=16+Math.random()*(RW-32)}const d=p.t-p.x;if(Math.abs(d)>1)p.x+=Math.sign(d)*dt*(p.go?60:22)}
  if(mode==='cake'){night=Math.min(1,night+dt);if(lit){blow=clamp(blow+(blowing?dt/2.4:-dt/3),0,1);if(blow>=1){lit=false;sfx.win();for(let i=0;i<6;i++)burst(VW*(i+.5)/6,VH*.35,14,true);taste()}}
    else if(!calm&&Math.random()<dt*16)bits.push({x:Math.random()*(VW+40),y:-4,vx:-9-Math.random()*8,vy:16+Math.random()*14,g:0,l:14,p:1,c:['#f6a5c0','#ffd0de','#ee86aa'][Math.floor(Math.random()*3)]})}
}

/* ---------- geser dan tap ---------- */
const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*VW,(e.clientY-r.top)/r.height*VH]};
function pick(x,y){const z=i=>i.k==='karpet'?-50:WALLK.has(i.k)?-100:SMALL.has(i.k)?1000:i.y;
  const hit=m=>S.items.filter(i=>{const[w,h]=D[i.k],[ox,oy]=O[i.r],up=broken(i.k)?20:0;return x>ox+i.x-m&&x<ox+i.x+w+m&&y>oy+i.y-h-m-up&&y<oy+i.y+m}).sort((a,b)=>z(b)-z(a))[0];return hit(0)||hit(5)}
const kuasDi=(x,y)=>kuasAda().find(q=>Math.hypot(O[q.r][0]+q.x+6-x,O[q.r][1]+q.y-6-y)<11),siapa=(x,y)=>[...ppl].sort((a,b)=>b.y-a.y).find(p=>Math.abs(O[p.r][0]+p.x-x)<10&&y>O[p.r][1]+p.y-43&&y<O[p.r][1]+p.y);
function ambil(q){S.kuas.push(q.i);save();sfx.ok();burst(O[q.r][0]+q.x+6,O[q.r][1]+q.y-6,14);const n=S.kuas.length;if(n===KUAS.length){sfx.win();ppl.forEach(p=>{p.h=1;hearts(O[p.r][0]+p.x,O[p.r][1]+p.y-46)});talk(ISI.rahasia||'Kuasnya lengkap!')}else talk('Kuas '+n+' dari '+KUAS.length+' ketemu. '+['Jatuh lagi, kan.','Kok bisa sampai situ.','Aku tidak kaget.','Satu lagi, pasti dekat.'][n-1])}
let sapa=0;const HAI=['Dipanggil? Sebentar, aku ke situ.','Aku di sini. Butuh apa?','Istirahat dulu. Sisanya aku.','Lauknya masih ada? Tanya saja, kok.'],CANTIK=['Itu yang punya rumah. Aku cuma bantu-bantu.','Yang ulang tahun boleh santai.','Sudah makan belum? Jangan lupa gara-gara melukis.'];
function colek(p){p.h=.7;sfx.tap();hearts(O[p.r][0]+p.x,O[p.r][1]+p.y-46,4);const a=ppl[0];
  if(p===ppl[1]&&(p.r!==a.r||Math.abs(p.x-a.x)>30)){if(p.r!==a.r){p.r=a.r;p.x=a.x>RW/2?10:RW-10}a.t=a.x=Math.round(a.x);a.w=9;p.t=a.x>RW/2?a.x-21:a.x+21;p.y=a.y-1;p.go=true;talk(HAI[0])}
  else talk(p===a?CANTIK[sapa++%CANTIK.length]:HAI[1+sapa++%3])}
cv.onpointerdown=e=>{if(mode!=='play'||drag)return;const[x,y]=at(e),i=pick(x,y),ku=kuasDi(x,y);if(ku){ambil(ku);return}if(!i){const p=siapa(x,y);if(p)colek(p);return}try{cv.setPointerCapture(e.pointerId)}catch{}
  const[ox,oy]=O[i.r];drag={i,x,y,dx:x-ox-i.x,dy:y-oy-i.y,moved:false,on:SMALL.has(i.k)||WALLK.has(i.k)||i.k==='karpet'?[]:S.items.filter(s=>SMALL.has(s.k)&&under(s)===i).map(s=>[s,s.x-i.x,s.y-i.y])}};
// perabot tempat barang kecil bertumpu, supaya ikut terbawa saat digeser
const under=s=>S.items.filter(f=>{if(SMALL.has(f.k)||WALLK.has(f.k)||f.k==='karpet'||f.r!==s.r)return false;const[w,h]=D[f.k],m=s.x+D[s.k][0]/2;return m>f.x&&m<f.x+w&&s.y>f.y-h-3&&s.y<f.y-1}).sort((a,b)=>b.y-a.y)[0];
cv.onpointermove=e=>{if(mode!=='play')return;const[x,y]=at(e);if(!drag){cv.style.cursor=pick(x,y)?'grab':'default';return}
  if(!drag.moved&&Math.hypot(x-drag.x,y-drag.y)<4)return;drag.moved=true;const{i}=drag,[w,h]=D[i.k];
  i.r=wide?(x>O[1][0]-2?1:0):(y>O[1][1]-2?1:0);const[ox,oy]=O[i.r];i.x=clamp(x-ox-drag.dx,-2,RW-w+2);const b=y-oy-drag.dy;
  i.y=WALLK.has(i.k)?clamp(b,h+1,FL-6):SMALL.has(i.k)?clamp(b,h+2,RH-1):clamp(b,FL+4,RH-1);for(const[s,a,q]of drag.on){s.r=i.r;s.x=i.x+a;s.y=i.y+q}};
cv.onpointerup=cv.onpointercancel=e=>{if(!drag)return;const{i,moved}=drag;drag=null;if(e.type==='pointercancel'||moved){i.x=Math.round(i.x);i.y=Math.round(i.y);S.items.forEach(s=>{s.x=Math.round(s.x);s.y=Math.round(s.y)});S.items.push(...S.items.splice(S.items.indexOf(i),1));sfx.put();save();return}const p=siapa(...at(e));p&&!broken(i.k)?colek(p):tap(i)};
const LINE={kulkas:'Lauk buat aku aman di dalam. Aku sudah cek dua kali.',bingkai:'Yang kiri paling cantik. Yang kanan beruntung.',lukisan:'Kastilnya indah dari jauh. Dari dekat kotak-kotak.',cucian:'Bajunya biar aku yang bilas.',ac:'Kalau sudah tidak dingin, kita cuci lagi berdua.',easel:'Lukisannya siap dilanjut. Kuasnya sudah lengkap belum?',keranjang:'Itu bagianku. Kamu tidak lihat apa-apa.',uyu:'Uyu! Kalau aku lembur, dia yang jaga kamu.',kasur:'Hari ini kamu boleh rebahan seharian. Resmi.',lemari:'Lampu tidurnya aku yang matikan. Kamu tidur duluan.',komputer:'CPU-nya hitam lis merah. Biar kelihatan kencang.',jam:'Sudah waktunya kamu istirahat.',dapur:'Belum kamu tanya, aku jawab duluan: enak.'};
function tap(i){if(broken(i.k)){open(i.k);return}i.v=(i.v+1)%12;i.drop=.5;sfx.tap();talk(i.k==='lampu'?(i.v%2?'Gelap. Romantis juga.':'Terang lagi.'):LINE[i.k]||'Bagus. Aku setuju sama semua pilihanmu.');save()}

/* ---------- suara ---------- */
let ac,out,muted=false,tune='',nt=0,st=0;const now=()=>ac?ac.currentTime:0,hz=n=>440*2**((n-69)/12);
function beep(f,t,d,ty='square',v=.05,to){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d)}
const sfx={tap:()=>beep(520,now(),.08,'square',.04,700),put:()=>beep(220,now(),.09,'triangle',.14,120),ok:()=>{beep(784,now(),.07);beep(1047,now()+.07,.12)},no:()=>beep(160,now(),.2,'square',.05,110),win:()=>[523,659,784,1047].forEach((f,i)=>beep(f,now()+i*.09,.2,'square',.06))};
const M=[76,0,79,0,84,0,79,0,81,0,79,76,72,0,0,0,77,0,81,0,84,0,81,0,79,0,76,74,72,0,0,0],BS=[48,55,52,55,45,52,48,52,41,48,45,48,43,50,48,0];
const HBD=[[67,.75],[67,.25],[69,1],[67,1],[72,1],[71,2],[67,.75],[67,.25],[69,1],[67,1],[74,1],[72,2],[67,.75],[67,.25],[79,1],[76,1],[72,1],[71,1],[69,1],[77,.75],[77,.25],[76,1],[72,1],[74,1],[72,3]];
setInterval(()=>{if(!ac||!tune||document.hidden)return;if(nt<now())nt=now()+.05;while(nt<now()+.3){if(tune==='home'){const i=st++%32;if(M[i])beep(hz(M[i]),nt,.24,'triangle',.05);if(i%2===0&&BS[i/2])beep(hz(BS[i/2]),nt,.3,'triangle',.06);nt+=.22}else{const[n,b]=HBD[st++%HBD.length];beep(hz(n),nt,b*.44,'square',.035);beep(hz(n-12),nt,b*.44,'triangle',.05);nt+=b*.46}}},80);
const play=n=>{tune=n;st=0;nt=0};
function audioOn(){try{ac=ac||new(window.AudioContext||webkitAudioContext)();if(!out){out=ac.createGain();out.connect(ac.destination)}out.gain.value=muted?0:1;ac.resume()}catch{ac=null}}
$('mute').onclick=()=>{muted=!muted;$('mute').textContent=muted?'Bisu':'Suara';$('mute').setAttribute('aria-pressed',muted);if(out)out.gain.value=muted?0:1};
$('wall').onclick=()=>{S.wall=(S.wall+1)%5;sfx.put();save()};

/* ---------- panel bawah ---------- */
const face=()=>{const a=make(24,27);a.getContext('2d').drawImage(HIM[0],0,0);return a};
function talk(s,btn,fn){const b=$('bar');b.className='';b.innerHTML='<p></p>';b.firstChild.textContent=s;b.prepend(face());
  if(!btn&&mode==='play'&&S.fixed.length===JK.length){btn='Sudah rapi';fn=toCake}
  if(btn){const q=document.createElement('button');q.className='go';q.textContent=btn;q.onclick=fn;b.append(q)}}
function status(){$('cnt').textContent='Beres '+S.fixed.length+'/'+JK.length;$('jobs').innerHTML=JK.filter(j=>!has(j)).map(j=>`<button data-j="${j}">Perbaiki ${JOB[j]}</button>`).join('');$('jobs').querySelectorAll('button').forEach(b=>b.onclick=()=>open(b.dataset.j))}
function title(){mode='title';$('cnt').hidden=$('wall').hidden=true;$('jobs').innerHTML='';const b=$('bar');b.className='big';
  b.innerHTML=`<div style="flex:1"><h1>${esc(ISI.judul)}</h1><p>${esc(ISI.pembuka)}</p>${ISI.masihContoh?'<small>Foto di versi ini masih contoh.</small>':''}</div><button class="go" id="start">${S.fixed.length?'Lanjut':'Mulai'}</button>`;b.prepend(face());
  $('start').onclick=()=>{audioOn();play('home');mode='play';night=0;$('cnt').hidden=$('wall').hidden=false;status();talk(S.fixed.length===JK.length?'Geser apa saja sesukamu. Kalau sudah pas, bilang ya.':S.fixed.length?'Lanjut lagi. Tap barang yang ada tanda kuningnya.':'Gelap, ya. Coba mulai dari lampunya. Tap tanda kuningnya.')}}

/* ---------- meja reparasi ---------- */
const act=$('act');let hint=null;
function open(id){act.innerHTML=`<div><div class="top"><h2>${JOB[id]}</h2><button id="help">Bantu aku</button><button id="back">Tutup</button></div><p class="talk" id="say" role="status"></p><div id="body" style="display:contents"></div></div>`;
  act.hidden=false;act.scrollTop=0;act.focus();let over=false;$('back').onclick=()=>{act.hidden=true;hint=null};
  hint=FIX[id]($('body'),s=>{if(!over)$('say').textContent=s},s=>{if(over)return;$('say').textContent=s;over=true;sfx.win();setTimeout(()=>!act.hidden&&done(id),1500)});$('help').onclick=()=>{if(!over){sfx.tap();hint()}}}
function done(id){
  hint=null;const m=ISI.cerita[id];act.innerHTML=`<div><div class="memo"><h2>${esc(m.judul)}</h2><p>${esc(m.isi)}</p><button class="go">Taruh di rumah</button></div></div>`;
  let pic;if(id==='bingkai')pic=photo();else{const a=sprite(id,false,0);pic=make(a.width,a.height);pic.getContext('2d').drawImage(a,0,0);pic.className='sp'}act.querySelector('.memo').prepend(pic);act.focus();
  act.querySelector('.go').onclick=()=>{act.hidden=true;if(!has(id)){S.fixed.push(id);const i=it(id);i.drop=1;burst(O[i.r][0]+i.x+D[id][0]/2,O[i.r][1]+i.y-D[id][1]/2,22);
      for(const[n,[r,x,y]]of Object.entries(GIVE[id]))if(!it(n))S.items.push({k:n,r,x,y,v:0,drop:1});save()}
    status();talk(S.fixed.length===JK.length?'Semua beres! Sekarang tata rumahnya sesukamu. Semua barang bisa digeser.':S.fixed.length===1?'Mantap! Ada barang baru, geser sesukamu. Eh, itu kuasmu jatuh. Tap untuk ambil.':'Ada barang baru lagi. Tap barangnya untuk ganti warna, tahan untuk geser.')}}
const scene2=()=>{const a=make(100,100),x=a.getContext('2d'),q=(l,b,e,w,h)=>{x.fillStyle=l;x.fillRect(b,e,w,h)};q('#a9d5d6',0,0,100,100);for(let i=0;i<10;i++)for(let j=0;j<7;j++)if((i+j)%2)q('#9bcacb',i*10,j*10,10,10);q('#fff',34,8,32,24);q('#8fd0e6',36,10,28,20);q('#7ab35c',36,24,28,6);q('#fff',49,10,2,20);
  x.imageSmoothingEnabled=false;x.drawImage(HER[0],4,18,48,88);x.save();x.translate(96,18);x.scale(-1,1);x.drawImage(HIM[0],0,0,48,88);x.restore();q('#f2e4cf',0,64,100,6);q('#b9825a',0,70,100,30);q('#c7d3de',47,50,4,15);q('#c7d3de',47,50,10,3);for(let i=0;i<5;i++)q('#fff',38+i*5,60-(i%2)*3,6,5);q('#fff',44,44,3,3);q('#fff',56,40,2,2);for(const b of[6,54]){q('#c9946a',b,76,40,20);q('#8a5a3a',b+18,82,4,8)}return a};
function photo(){const f=()=>{const a=scene2();a.style.imageRendering='pixelated';return a};if(!ISI.fotoBingkai)return f();const g=new Image();g.alt='Foto kita';g.onerror=()=>g.replaceWith(f());g.src=ISI.fotoBingkai;return g}

// papan canvas dengan pointer dalam koordinat papan
function board(el,w,h,on){const a=make(w*2,h*2),x=a.getContext('2d');a.className='board';a.style.aspectRatio=w+'/'+h;a.style.width=w*1.25+'px';el.append(a);x.scale(2,2);x.imageSmoothingEnabled=false;
  const p=e=>{const r=a.getBoundingClientRect();return[(e.clientX-r.left-3)/(r.width-6)*w,(e.clientY-r.top-3)/(r.height-6)*h]};let d=false;
  a.onpointerdown=e=>{e.preventDefault();if(d)return;d=true;try{a.setPointerCapture(e.pointerId)}catch{}on.down?.(...p(e))};a.onpointermove=e=>{if(d)on.move?.(...p(e))};a.onpointerup=a.onpointercancel=e=>{if(!d)return;d=false;on.up?.(...p(e))};
  const q=(c,b,y,m,n)=>{x.fillStyle=c;x.fillRect(b,y,m,n)};return{a,x,q}}

const FIX={
lampu(el,say,win){
  const C=['#c93a60','#ffd23e','#3f70ad','#4b8a52'],N=['merah','kuning','biru','hijau'];let order=shuffle([0,1,2,3]);if(order.every((v,i)=>v===i))order.reverse();const ok=[];let cur=null;
  say('Kabelnya aku cabut semua, terus lupa urutannya. Tarik kabel kiri ke warna yang sama.');
  const y=i=>62+i*62,b=board(el,300,320,{down(px,py){const i=[0,1,2,3].find(i=>px<130&&Math.abs(py-y(i))<28&&!ok.includes(i));if(i!==undefined)cur={i,x:px,y:py};draw()},move(px,py){if(cur){cur.x=px;cur.y=py;draw()}},
    up(px,py){if(!cur)return;const j=[0,1,2,3].find(j=>px>180&&Math.abs(py-y(j))<30);if(j!==undefined){if(order[j]===cur.i)join(cur.i);else{sfx.no();say('Aduh, kesetrum sedikit. Itu bukan pasangannya.')}}cur=null;draw()}});
  const wire=(x0,y0,x1,y1,c)=>{const x=b.x;for(const[w,k]of[[16,INK],[10,c]]){x.strokeStyle=k;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(x0,y0);x.bezierCurveTo(x0+60,y0+24,x1-60,y1+24,x1,y1);x.stroke()}};
  function join(i){ok.push(i);sfx.ok();draw();ok.length===4?win('Nyala! Oke, kamu resmi teknisi rumah ini.'):say('Kabel '+N[i]+' tersambung. '+(4-ok.length)+' lagi.')}
  function draw(){const q=b.q;q('#d9b98c',0,0,300,320);for(let i=0;i<8;i++)q('#cfac7c',0,i*40,300,3);for(const[i,l]of[[0,20],[1,244]]){q(INK,l-3,22,42,276);q('#6d7488',l,25,36,270)}
    for(let i=0;i<4;i++){for(const[l,n]of[[24,i],[248,order[i]]]){q(INK,l,y(i)-15,28,30);q(C[n],l+3,y(i)-12,22,24);q('#ffffff88',l+3,y(i)-12,22,5);for(let j=0;j<=n;j++)q('#fff',l+7+(j%2)*8,y(i)-3+(j>>1)*7,4,4)}}
    for(const i of ok)wire(52,y(i),248,y(order.indexOf(i)),C[i]);if(cur)wire(52,y(cur.i),cur.x,cur.y,C[cur.i])}
  draw();return()=>{const i=[0,1,2,3].find(i=>!ok.includes(i));if(i!==undefined)join(i)}},

kulkas(el,say,win){
  // bentuk [kolom,baris], warna, posisi jawaban
  const PC=[{n:'lauk',s:[[0,0],[1,0],[0,1],[1,1]],c:'#d9483f',a:[0,0]},{n:'susu',s:[[0,0],[0,1],[0,2]],c:'#f4f7fa',a:[3,0]},{n:'jus',s:[[0,0],[0,1]],c:'#f0a040',a:[2,0]},{n:'telur',s:[[0,0],[1,0],[2,0]],c:'#e9c79c',a:[0,2]},{n:'sayur',s:[[0,0],[0,1],[1,1],[2,1]],c:'#6fae4f',a:[0,3]},{n:'kue',s:[[0,0],[1,0],[2,0],[2,1]],c:'#ec8fb0',a:[1,3]}];
  const U=38,GX=74,GY=14,home=[[8,222],[96,222],[142,222],[184,222],[8,312],[184,312]];PC.forEach((p,i)=>{p.x=home[i][0];p.y=home[i][1];p.h=home[i];p.g=null});let cur=null;
  say('Isinya tumpah semua. Tata lagi sampai muat. Kotak merah itu lauk buat aku, jangan ketinggalan.');
  const fits=(p,g)=>p.s.every(([a,b])=>{const u=g[0]+a,v=g[1]+b;return u>=0&&u<4&&v>=0&&v<5&&!PC.some(o=>o!==p&&o.g&&o.s.some(([m,n])=>o.g[0]+m===u&&o.g[1]+n===v))});
  const put=(p,g)=>{p.g=g;p.x=GX+g[0]*U;p.y=GY+g[1]*U},back=p=>{p.g=null;[p.x,p.y]=p.h},chk=()=>{const n=PC.filter(p=>p.g).length;if(n===6)win('Muat semua! Aku biasanya langsung tutup pintunya sambil didorong.');else say(n+' dari 6 masuk. '+(n>3?'Kalau mentok, keluarkan satu dan putar otak lagi.':'Pas banget naruhnya.'))};
  const b=board(el,300,396,{down(px,py){for(let i=5;i>=0;i--){const p=PC[i];if(p.s.some(([a,c])=>px>p.x+a*U&&px<p.x+a*U+U&&py>p.y+c*U&&py<p.y+c*U+U)){cur=p;p.g=null;p.dx=px-p.x;p.dy=py-p.y;break}}},move(px,py){if(cur){cur.x=clamp(px-cur.dx,-20,270);cur.y=clamp(py-cur.dy,-10,370);draw()}},
    up(){if(!cur)return;const p=cur;cur=null;const g=[Math.round((p.x-GX)/U),Math.round((p.y-GY)/U)];if(fits(p,g)){put(p,g);sfx.put();chk()}else back(p);draw()}});
  function piece(p){const q=b.q,on=(a,c)=>p.s.some(([m,n])=>m===a&&n===c);for(const[a,c]of p.s)q(INK,p.x+a*U-1,p.y+c*U-1,U+2,U+2);
    for(const[a,c]of p.s){const l=on(a-1,c)?0:2,t=on(a,c-1)?0:2,r=on(a+1,c)?0:2,d=on(a,c+1)?0:2,x=p.x+a*U,y=p.y+c*U;q(p.c,x+l,y+t,U-l-r,U-t-d);if(t)q('#ffffff77',x+l,y+t,U-l-r,4);if(d)q('#2b1a2433',x+l,y+U-d-4,U-l-r,4);
      if(p.n==='telur'){q('#fff6ea',x+10,y+9,18,20);q('#fff',x+13,y+11,6,7)}if(p.n==='sayur'){q('#4b8a52',x+9,y+12,20,14);q('#a9d57a',x+13,y+8,10,8)}if(p.n==='kue'){q('#fff',x+8,y+10,22,8);q('#c93a60',x+16,y+8,6,6)}}
    if(p.n==='lauk'){q('#fff',p.x+16,p.y+26,44,24);q('#c93a60',p.x+28,p.y+31,8,8);q('#c93a60',p.x+40,p.y+31,8,8);q('#c93a60',p.x+30,p.y+37,16,5);q('#c93a60',p.x+35,p.y+42,6,4)}
    if(p.n==='susu'){q('#3f70ad',p.x+2,p.y+44,U-4,34);q('#fff',p.x+11,p.y+54,16,14)}if(p.n==='jus'){q('#fff',p.x+8,p.y+30,22,20);q('#f0a040',p.x+14,p.y+35,10,10)}}
  function draw(){const q=b.q;q('#e9d3b4',0,0,300,396);for(let i=0;i<10;i++)q('#dfc6a3',i*32,214,2,182);q(INK,GX-12,GY-12,4*U+24,5*U+24);q('#a5d6d6',GX-9,GY-9,4*U+18,5*U+18);q('#eefafa',GX,GY,4*U,5*U);
    for(let i=0;i<4;i++)for(let j=0;j<5;j++)q('#d3e8ea',GX+i*U+2,GY+j*U+2,U-4,U-4);for(const p of PC)if(p!==cur)piece(p);if(cur)piece(cur)}
  draw();return()=>{for(const p of PC)if(p.g&&(p.g[0]!==p.a[0]||p.g[1]!==p.a[1]))back(p);const p=PC.find(p=>!p.g);if(p){put(p,p.a);sfx.put();chk()}draw()}},

cucian(el,say,win){
  // sisi: 0 atas, 1 kanan, 2 bawah, 3 kiri. lurus menghubungkan r & r+2, siku r & r+1
  const T='scsscsccscccsscc'.split(''),sol={'0,0':1,'1,0':2,'1,1':0,'1,2':0,'2,2':3,'2,1':1,'3,1':2,'3,2':0,'3,3':0},ty={'0,0':'s','1,0':'c','1,1':'s','1,2':'c','2,2':'c','2,1':'c','3,1':'c','3,2':'s','3,3':'c'};
  const G=T.map((t,i)=>{const p=i%4+','+(i>>2),w=ty[p]||t;let r=Math.floor(Math.random()*4);if(p in sol&&(w==='s'?r%2===sol[p]%2:r===sol[p]))r=(r+1)%4;return{t:w,r}});let won=false;
  say('Kerannya mampet, cuciannya jadi numpuk. Tap pipanya sampai air mengalir dari kiri atas ke kanan bawah.');
  const flow=()=>{let x=0,y=0,from=3;const wet=[];for(let n=0;n<20;n++){if(x>3&&y===3)return[wet,true];if(x<0||x>3||y<0||y>3)return[wet,false];const g=G[y*4+x],e=[g.r%4,(g.r+(g.t==='s'?2:1))%4];if(!e.includes(from)||wet.includes(y*4+x))return[wet,false];wet.push(y*4+x);const o=e[0]===from?e[1]:e[0];x+=[0,1,0,-1][o];y+=[-1,0,1,0][o];from=(o+2)%4}return[wet,false]};
  const U=58,GX=34,GY=30,b=board(el,300,292,{down(px,py){const x=Math.floor((px-GX)/U),y=Math.floor((py-GY)/U);if(won||x<0||y<0||x>3||y>3)return;const g=G[y*4+x];g.r=(g.r+1)%4;sfx.tap();draw()}});
  function draw(){const q=b.q,x=b.x,[wet,ok]=flow();q('#7fa7b8',0,0,300,292);q(INK,GX-5,GY-5,U*4+10,U*4+10);
    const pipe=(cx,cy,sides,w)=>{for(const[t,c]of[[26,INK],[20,w?'#4fb0e0':'#c3ccd6']])for(const s of sides){const h=t/2;x.fillStyle=c;const L=U/2;if(s===0)x.fillRect(cx-h,cy-L,t,L+h);if(s===1)x.fillRect(cx-h,cy-h,L+h,t);if(s===2)x.fillRect(cx-h,cy-h,t,L+h);if(s===3)x.fillRect(cx-L,cy-h,L+h,t)}x.fillStyle='#ffffff88';for(const s of sides){if(s===1)x.fillRect(cx,cy-7,U/2,4);if(s===3)x.fillRect(cx-U/2,cy-7,U/2,4);if(s===0)x.fillRect(cx-7,cy-U/2,4,U/2);if(s===2)x.fillRect(cx-7,cy,4,U/2)}};
    q(wet.length?'#4fb0e0':'#c3ccd6',0,GY+U/2-10,GX,20);q(ok?'#4fb0e0':'#c3ccd6',GX+U*4,GY+U*3.5-10,40,20);
    G.forEach((g,i)=>{const a=GX+i%4*U,c=GY+(i>>2)*U;q((i+(i>>2))%2?'#e9dcc8':'#dccbb2',a,c,U,U);pipe(a+U/2,c+U/2,[g.r%4,(g.r+(g.t==='s'?2:1))%4],wet.includes(i))});
    if(ok&&!won){won=true;win('Airnya ngalir! Cuciannya biar aku yang lanjut.')}}
  draw();return()=>{const p=Object.keys(sol).find(p=>{const[x,y]=p.split(',').map(Number),g=G[y*4+x];return g.t==='s'?g.r%2!==sol[p]%2:g.r!==sol[p]});if(p){const[x,y]=p.split(',').map(Number);G[y*4+x].r=sol[p];say('Yang ini harusnya begini. Aku lihat di video.');draw()}}},

bingkai(el,say,win){
  const CW=66,CH=52,FX=51,FY=26,src=make(CW*6,CH*6),s=src.getContext('2d');
  const put=im=>{s.imageSmoothingEnabled=!!im.naturalWidth;const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,k=Math.max(src.width/w,src.height/h),a=src.width/k,b=src.height/k;s.drawImage(im,(w-a)/2,(h-b)/2,a,b,0,0,src.width,src.height)};
  put(scene2());if(ISI.fotoBingkai){const g=new Image();g.onload=()=>{put(g);draw()};g.src=ISI.fotoBingkai}
  const slot=shuffle([...Array(9).keys()]),P=slot.map((n,i)=>({i:i%3,j:(i/3)|0,x:n<5?4+n*56:32+(n-5)*56,y:n<5?226:292,ok:false}));let cur=null,z=[...P];
  const hx=p=>FX+p.i*CW,hy=p=>FY+p.j*CH,left=()=>P.filter(p=>!p.ok).length,lock=p=>{p.ok=true;p.x=hx(p);p.y=hy(p);z=[p,...z.filter(q=>q!==p)];sfx.ok();left()?say(left()+' potong lagi. Pelan-pelan saja.'):win('Utuh! Ini langsung aku pajang.')};
  say('Foto kita aku jadikan puzzle, terus bingkainya jatuh. Susun lagi, ya.');
  const b=board(el,300,352,{down(x,y){cur=[...z].reverse().find(p=>!p.ok&&x>p.x-3&&x<p.x+CW+3&&y>p.y-3&&y<p.y+CH+3);if(cur){cur.sx=x-cur.x;cur.sy=y-cur.y;z=[...z.filter(q=>q!==cur),cur];draw()}},move(x,y){if(cur){cur.x=clamp(x-cur.sx,-20,254);cur.y=clamp(y-cur.sy,-10,316);draw()}},up(){if(!cur)return;const p=cur;cur=null;if(Math.hypot(p.x-hx(p),p.y-hy(p))<24)lock(p);else sfx.put();draw()}});
  function draw(){const q=b.q,x=b.x;q('#e9d3b4',0,0,300,352);for(let i=0;i<9;i++)q('#dfc6a3',0,i*42,300,2);
    q(INK,FX-19,FY-19,CW*3+38,CH*3+38);q('#a8734c',FX-16,FY-16,CW*3+32,CH*3+32);q('#c9946a',FX-16,FY-16,CW*3+32,4);q('#8a5a3a',FX-16,FY+CH*3+12,CW*3+32,4);q('#fffaf0',FX-6,FY-6,CW*3+12,CH*3+12);
    for(let i=0;i<9;i++)q((i%2)?'#e8dcc4':'#dfd1b5',FX+i%3*CW,FY+((i/3)|0)*CH,CW,CH);
    for(const p of z){if(!p.ok){q('#2b1a2444',p.x+3,p.y+5,CW,CH);q(INK,p.x-2,p.y-2,CW+4,CH+4)}x.drawImage(src,p.i*CW*2,p.j*CH*2,CW*2,CH*2,p.x,p.y,CW,CH)}}
  draw();return()=>{const p=P.find(p=>!p.ok);if(p)lock(p);draw()}},

dapur(el,say,win){
  // tiap piring: 0 gosok, 1 dibilas suami, 2 tarik ke rak
  const RIM=['#8fb7d6','#f0a3b8','#8cc063'],N=16,CX=150,CY=232,cell=[];let n=0,step=0,x0=CX,y0=CY,px=236,py=300,down=false,t0=0,gone=false;const done=[];
  const dirt=()=>{for(let j=0;j<N;j++)for(let i=0;i<N;i++)cell[j*N+i]=Math.hypot(i-7.5,j-7.5)<8.6?2:0};dirt();const total=cell.filter(c=>c).length;
  say('Kayak biasa, bagi tugas. Kamu gosok, aku yang bilas.');
  const rinse=()=>{step=1;t0=performance.now();sfx.ok();say('Sini, giliran aku bilas.');setTimeout(()=>step===1&&t0&&clean(),1100)};
  const clean=()=>{if(gone||step!==1)return;cell.fill(0);step=2;x0=CX;y0=CY;say('Kinclong. Sekarang kamu tata di rak atas.');draw()};
  const wipe=(x,y)=>{if(step)return;for(let j=0;j<N;j++)for(let i=0;i<N;i++)if(cell[j*N+i]===2&&Math.hypot(CX-80+i*10+5-x,CY-80+j*10+5-y)<22)cell[j*N+i]=1;if(cell.filter(c=>c===2).length<total*.05)rinse()};
  let grab=false;const rack=()=>{done.push(n);n++;x0=CX;y0=CY;px=236;py=300;grab=false;sfx.put();if(n===3){step=3;gone=true;win('Selesai! Kamu cuci, aku bilas. Tim paling kompak.')}else{step=0;dirt();say(n===1?'Dua piring lagi.':'Satu lagi, yang paling berminyak.')}draw()};
  const b=board(el,300,352,{down(x,y){down=true;px=x;py=y;if(step===2)grab=Math.hypot(x-x0,y-y0)<84;else wipe(x,y);draw()},move(x,y){if(step===2&&grab){x0=clamp(x0+x-px,20,280);y0=clamp(y0+y-py,40,290)}else{const m=Math.ceil(Math.hypot(x-px,y-py)/12),a=px,c=py;for(let i=1;i<=m;i++)wipe(a+(x-a)*i/m,c+(y-c)*i/m)}px=x;py=y;draw()},up(){down=false;if(step===2&&grab){if(y0<150)rack();else{x0=CX;y0=CY}}grab=false;draw()}});
  const plate=(x,cx,cy,r,c)=>{const d=(k,q)=>{x.fillStyle=q;x.beginPath();x.arc(cx,cy,r*k,0,7);x.fill()};d(1.05,INK);d(1,'#fff');d(.9,c);d(.8,'#fff');d(.62,'#e6ecf2');d(.58,'#f7fafc')};
  function draw(){const q=b.q,x=b.x;q('#a9d5d6',0,0,300,352);for(let i=0;i<10;i++)for(let j=0;j<4;j++)if((i+j)%2)q('#9bcacb',i*30,j*30,30,30);
    q(INK,0,120,300,232);q('#f2e4cf',0,123,300,14);q('#8fa3b5',14,137,272,215);q('#6f8496',14,137,272,8);q('#a9bccb',22,145,256,207);q('#5fb3d9',22,306,256,46);q('#8fd0ea',22,306,256,4);
    q(INK,24,94,252,12);q('#c9946a',26,96,248,8);for(let i=0;i<13;i++){q(INK,31+i*19,60,5,36);q('#deb184',32+i*19,61,3,35)}
    done.forEach((d,i)=>plate(x,72+i*78,64,32,RIM[d]));
    q(INK,134,116,32,24);q('#c3ccd6',137,116,26,21);q('#8b9aa8',137,132,26,5);
    if(n<3){const s=step===2?clamp((y0-70)/162,.42,1):1;plate(x,x0,y0,80*s,RIM[n]);if(step<2){x.save();x.beginPath();x.arc(CX,CY,79,0,7);x.clip();const f=step===1?(performance.now()-t0)/1000*N:-1;cell.forEach((c,i)=>{if(!c)return;const j=(i/N)|0,u=CX-80+i%N*10,v=CY-80+j*10,m=noise(i*3.1+n*50);if(j<f)return;if(c===2){if(m>.42)q(m>.7?'#a5703a':'#c98d4a',u,v,10,10);if(m>.88)q('#7a4a24',u+2,v+2,5,5);if(m<.12)q('#8cc063',u+3,v+3,5,4);if(m>=.12&&m<=.42)q('#e8cfa2',u,v,10,10)}else{q('#eef8fc',u,v,10,10);q(m>.5?'#fff':'#bfe0f0',u+(m*5|0),v+2,5,5)}});
        x.restore();if(step===1)for(let i=0;i<12;i++)q(i%2?'#7fc4e0':'#c9ecf7',139+i*2,138+(i%3)*2,2,Math.min(150,f*10+10))}
      else if(!grab){q('#fff',x0-34,y0-38,14,5);q('#fff',x0-38,y0-34,5,14)}}
    if(step===0){q(INK,px-23,py-14,46,28);q('#ffd23e',px-20,py-11,40,14);q('#4b8a52',px-20,py+3,40,8);q('#ffe98f',px-15,py-8,6,4);q('#e0b02e',px+3,py-5,5,4);if(down)for(let i=0;i<5;i++)q('#fff',px-26+noise(i+px)*52,py-18+noise(i*3+py)*36,5,5)}}
  draw();const loop=()=>{if(act.hidden||!b.a.isConnected){gone=true;return}if(step===1)draw();requestAnimationFrame(loop)};loop();
  return()=>{if(step===0){cell.forEach((c,i)=>{if(c)cell[i]=1});rinse()}else if(step===1)clean();else if(step===2)rack();draw()}},

ac(el,say,win){
  // 0 buka penutup, 1 sikat debu, 2 bilas busa, 3 nyalakan
  let step=0,clips=[true,true],px=150,py=265,down=false,fan=false,t0=0;const CW=24,CH=14,cell=Array(CW*CH).fill(2),X=30,Y=52;
  say('AC-nya sudah tidak dingin. Kayak biasa, kita cuci bareng. Tap dua pengait merahnya dulu.');
  const dirty=q=>cell.filter(c=>c===q).length,next=()=>{if(step===1&&dirty(2)<CW*CH*.06){cell.forEach((c,i)=>{if(c===2)cell[i]=1});step=2;sfx.ok();say('Debunya sudah jadi busa semua. Sekarang bilas pakai air. Aku pegang embernya.')}
    else if(step===2&&dirty(1)<CW*CH*.06){cell.fill(0);step=3;sfx.ok();say('Bersih! Coba nyalakan pakai remote. Tap tombol hijaunya.')}};
  const wipe=(x,y)=>{if(step!==1&&step!==2)return;const from=step===1?2:1,r=step===1?21:27;for(let j=0;j<CH;j++)for(let i=0;i<CW;i++)if(cell[j*CW+i]===from&&Math.hypot(X+i*10+5-x,Y+j*10+5-y)<r)cell[j*CW+i]--;next()};
  const clip=i=>{if(!clips[i])return;clips[i]=false;sfx.tap();if(!clips[0]&&!clips[1]){step=1;say('Wah, debunya. Sikat sampai semuanya berbusa.')}else say('Satu lagi.')};
  const on=()=>{if(step!==3||fan)return;fan=true;t0=performance.now();win('Adem lagi! Kita sudah cocok buka jasa cuci AC.')};
  const b=board(el,300,350,{down(x,y){down=true;px=x;py=y;if(step===0){if(Math.hypot(x-60,y-196)<34)clip(0);else if(Math.hypot(x-240,y-196)<34)clip(1)}else if(step===3&&x>214&&y>236)on();else wipe(x,y);draw()},move(x,y){const d=Math.hypot(x-px,y-py),n=Math.ceil(d/12),a=px,c=py;for(let i=1;i<=n;i++)wipe(a+(x-a)*i/n,c+(y-c)*i/n);px=x;py=y;draw()},up(){down=false;draw()}});
  function draw(){const q=b.q,x=b.x;q('#cfe3e6',0,0,300,350);for(let i=0;i<10;i++)for(let j=0;j<8;j++)if((i+j)%2)q('#c3dadd',i*30,j*30,30,30);q('#b98a62',0,300,300,50);q('#a27450',0,300,300,3);
    q(INK,13,21,274,194);q('#f4f8fb',16,24,268,188);q('#d3dde6',16,196,268,16);q('#8b9aa8',X-4,Y-4,CW*10+8,CH*10+8);
    for(let i=0;i<48;i++)q(i%2?'#9cc3d6':'#d9ecf4',X+i*5,Y,5,CH*10);for(let j=0;j<4;j++)q('#7ea8bd',X,Y+18+j*34,CW*10,2);
    cell.forEach((c,i)=>{if(!c)return;const u=X+i%CW*10,v=Y+(i/CW|0)*10,m=noise(i*3.7);if(c===2){q(m>.5?'#8f7c63':'#a3906f',u,v,10,10);if(m>.7)q('#75644e',u+2,v+3,4,3);if(m<.2)q('#bba987',u+4,v+2,4,4)}else{q('#eef8fc',u,v,10,10);q(m>.5?'#fff':'#c5e4f0',u+(m*5|0),v+2,5,5)}});
    if(step===0){q('#e8eff4',18,26,264,172);q('#fff',18,26,264,8);for(let i=0;i<5;i++)q('#c4d1dc',34,62+i*24,232,5);q('#9fb4c4',126,40,48,8);for(const[i,u]of[[0,48],[1,228]]){q(INK,u-2,184,28,26);q(clips[i]?'#c93a60':'#a9b8c4',u,186,24,22);q('#ffffff77',u,186,24,5)}}
    if(fan)for(let i=0;i<14;i++){const s=((performance.now()-t0)/900+noise(i))%1;q('#8fd0e6',24+i*19,218+s*74,3,14);q('#fff',28+i*19,226+s*66,2,8)}
    q(INK,18,262,62,62);q('#5fa5b8',21,266,56,55);q('#7ab8c8',21,266,56,8);q('#a9dbe6',25,278,6,34);if(step>=2)q('#fff',26,260,46,8);
    q(INK,216,238,56,96);q('#f4f8fb',219,241,50,90);q('#bcd9c4',225,247,38,22);x.fillStyle=INK;x.font='700 16px "Pixelify Sans",monospace';x.textAlign='center';x.fillText(fan?'24':'--',244,264);q(INK,231,276,26,22);q(step===3&&!fan?'#5fc46a':'#8fae95',233,278,22,18);q('#c4d1dc',227,306,14,8);q('#c4d1dc',247,306,14,8);
    if(step===1||step===2){const u=down?px:px,v=py;if(step===1){q(INK,u-22,v-10,44,22);q('#e0a04a',u-20,v-8,40,10);q('#fff6dc',u-20,v+2,40,8);for(let i=0;i<7;i++)q('#d9c79e',u-18+i*6,v+4,2,6)}else{q(INK,u-9,v-24,18,20);q('#3f70ad',u-7,v-22,14,16);for(let i=0;i<9;i++)q('#7fc4e0',u-20+noise(i+px)*40,v-6+noise(i*3+py)*26,3,6)}}}
  draw();const loop=()=>{if(act.hidden||!b.a.isConnected)return;if(fan)draw();requestAnimationFrame(loop)};loop();
  return()=>{if(step===0)clip(clips[0]?0:1);else if(step===1||step===2){const from=step===1?2:1;cell.forEach((c,i)=>{if(c===from)cell[i]--});next()}else on();draw()}},

lukisan(el,say,win){
  const W=22,H=18,U=15,fill=Array(W*H).fill(false);let col=1,on=false;PIC.forEach((r,j)=>[...r].forEach((q,i)=>{if(i+j<PRE)fill[j*W+i]=true}));
  const val=n=>+PIC[Math.floor(n/W)][n%W],left=q=>fill.filter((f,i)=>!f&&(!q||val(i)===q)).length;
  say('Lukisan ini berhenti di tengah gara-gara marathon Marvel. Pilih warna, lalu sapukan ke angka yang sama.');
  const brush=(px,py)=>{const x=Math.floor(px/U),y=Math.floor(py/U);let hit=false;for(const[a,b]of[[0,0],[1,0],[0,1],[-1,0],[0,-1]]){const u=x+a,v=y+b,n=v*W+u;if(u<0||v<0||u>=W||v>=H||fill[n]||val(n)!==col)continue;fill[n]=true;hit=true}if(hit)after()};
  const after=()=>{draw();if(!left()){win('Selesai! Kastilnya buat kamu, sakuranya juga.');return}if(!left(col)){sfx.ok();const nx=PN.find(q=>left(q));say('Warna '+col+' habis. Lanjut ke nomor '+nx+'.');set(nx)}};
  const b=board(el,W*U,H*U,{down(x,y){on=true;brush(x,y)},move(x,y){if(on)brush(x,y)},up(){on=false}});b.a.style.width='100%';
  el.insertAdjacentHTML('beforeend',`<div class="pal">${PN.map(q=>`<button style="--c:${PCOL[q]}" data-q="${q}" aria-label="Warna nomor ${q}">${q}</button>`).join('')}</div>`);
  function set(q){col=q;el.querySelectorAll('[data-q]').forEach(n=>{n.setAttribute('aria-pressed',+n.dataset.q===q);n.style.opacity=left(+n.dataset.q)?1:.35});draw()}
  el.querySelectorAll('[data-q]').forEach(n=>n.onclick=()=>set(+n.dataset.q));
  function draw(){const x=b.x;x.font='800 11px Nunito,sans-serif';x.textAlign='center';for(let j=0;j<H;j++)for(let i=0;i<W;i++){const n=j*W+i,q=val(n);if(fill[n])for(let a=0;a<4;a++)b.q(tone(PCOL[q],(noise(i*7+j*31+a*3)-.5)*38),i*U+(a%2)*U/2,j*U+(a>>1)*U/2,U/2,U/2);else{b.q('#c9bb9e',i*U,j*U,U,U);b.q(q===col?'#ffe9a8':'#f7efdf',i*U+.5,j*U+.5,U-1,U-1);x.fillStyle=q===col?INK:'#8d7b6c';x.fillText(q,i*U+U/2,j*U+U/2+4)}}}
  set(1);return()=>{fill.forEach((f,i)=>{if(!f&&val(i)===col)fill[i]=true});after()}}
};

/* ---------- akhir ---------- */
let shot=null;
function toCake(){
  scene(false);const w=wide?RW*2+20:RW+20,h=(wide?RH:RH*2+4)+52,x=Math.max(0,O[0][0]-8),y=Math.max(0,O[0][1]-42);const cw=Math.min(w,VW-x),ch=Math.min(h,VH-y);shot=make(Math.round(cw*k),Math.round(ch*k));shot.getContext('2d').drawImage(cv,Math.round(x*k),Math.round(y*k),shot.width,shot.height,0,0,shot.width,shot.height);
  mode='cake';night=0;blow=0;lit=true;bits=[];$('cnt').hidden=$('wall').hidden=true;play('hbd');talk('Buat permintaan dulu. Lalu tahan tombolnya sampai semua lilin padam.','Tahan untuk tiup',()=>{});
  const b=$('bar').querySelector('.go');b.id='blow';b.style.cssText='touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;min-height:64px';b.onpointerdown=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch{}blowing=true};b.onpointerup=b.onpointercancel=b.onblur=()=>blowing=false;b.oncontextmenu=e=>e.preventDefault();b.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();blowing=true}};b.onkeyup=()=>blowing=false}
function taste(){blowing=false;const q=[['Semoga terkabul! Kuenya beli, soalnya yang jago masak di rumah ini cuma kamu.','Masakanku enak nggak?'],['Enak.','Beneran enak nggak?'],['Beneran enak.','Serius, enak nggak?'],['Serius, '+ISI.panggilan+'. Semuanya enak, sampai aku nggak bisa pilih satu favorit. Mau tanya berapa kali pun, jawabanku sama.','Buka surat']];let i=0;
  const next=()=>{const[a,b]=q[i++];talk(a,b,()=>{sfx.ok();i<4?next():ending()})};next()}
function ending(){
  mode='end';const e=$('end');e.innerHTML=`<section class="home"><h2>Rumah versi kamu</h2></section><section><h1>${esc(ISI.suratJudul)}</h1>${ISI.surat.map(p=>`<p>${esc(p)}</p>`).join('')}<p><strong>${esc(ISI.tertanda)}</strong></p></section>
  <section class="gift"><h2>Hadiah buat kamu</h2><ul>${ISI.hadiah.map(p=>`<li>${esc(p)}</li>`).join('')}</ul><h2>${S.kuas.length<KUAS.length?'Kuas yang ketemu':'Rahasia kecil'}</h2><p>${S.kuas.length<KUAS.length?S.kuas.length+' dari '+KUAS.length+'. Sisanya masih jatuh di rumah. Kalau lengkap, ada pesan rahasia.':esc(ISI.rahasia||'')}</p><button id="tidy">Tata rumah lagi</button> <button id="again">Ulang dari awal</button></section>`;
  if(shot)e.querySelector('.home').append(shot);e.hidden=false;e.scrollTop=0;e.focus();
  $('tidy').onclick=()=>{e.hidden=true;title();$('start').click()};$('again').onclick=()=>{S=fresh();save();e.hidden=true;dim=1;title()}}
title();fit();let last=performance.now();
const loop=n=>{const dt=Math.min(.05,(n-last)/1000);last=n;if(mode!=='end'){tick(dt);if(act.hidden){scene(mode!=='cake');if(mode==='cake')cake()}}requestAnimationFrame(loop)};requestAnimationFrame(loop);
window.kado={sprite,tick,bench:()=>{const s=performance.now();for(let i=0;i<30;i++)scene();c.getImageData(0,0,1,1);return(performance.now()-s)/30},hint:()=>hint?.(),open,S:()=>S,O:()=>O,view:()=>[VW,VH],size:q=>D[q],blow:v=>blowing=v,mode:()=>mode};
}
