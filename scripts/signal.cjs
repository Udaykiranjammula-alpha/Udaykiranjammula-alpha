// Signal • original motion graphics for Jammula Uday Kiran.
// npm install --no-save @napi-rs/canvas@0.1.100
// node scripts/signal.cjs film | ffmpeg -f rawvideo -pixel_format rgba -video_size 1280x720 -framerate 30 -i - -i score.wav -c:v libx264 -crf 19 -pix_fmt yuv420p -c:a aac -movflags +faststart signal.mp4
// Generate score.wav with node scripts/signal.cjs audio. Other modes: poster, cover, loop.
const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas')
const {writeFileSync}=require('node:fs')
const {once}=require('node:events')
const {join}=require('node:path')
const mode=process.argv[2]||'poster',scale=+(process.argv[3]||1)
const W=1280,H=mode==='cover'?1280/3:720
const canvas=createCanvas(Math.round(W*scale),Math.round(H*scale)),g=canvas.getContext('2d')
const {sin,cos,PI,exp,pow,abs,floor}=Math, TAU=2*PI
const ink='#08080a',ivory='#fff2dc',rust='#ff3824',sand='#bda990'
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x))
let seed=1
const rnd=()=> (seed=seed*16807%2147483647)/2147483647
function box(x,y,w,h,c,a=1){g.globalAlpha=a;g.fillStyle=c;g.fillRect(x,y,w,h)}
function disc(x,y,r,c,a=1){g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function poly(v,c,w=0,a=1){
 g.globalAlpha=a;g.beginPath();g.moveTo(...v[0]);for(let i=1;i<v.length;i++)g.lineTo(...v[i])
 if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke()}else{g.fillStyle=c;g.fill()}
}
function ring(x,y,r,c,w=1,a=1,from=0,to=TAU){
 g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,from,to);g.stroke()
}
function glow(x,y,r,c,a=1){
 const grad=g.createRadialGradient(x,y,0,x,y,r)
 grad.addColorStop(0,c);grad.addColorStop(1,c+'00');box(x-r,y-r,2*r,2*r,grad,a)
}
function light(x,y,r=5){
 glow(x,y,r*8,rust,.45);glow(x,y,r*3,rust);disc(x,y,r,ivory)
}
function title(t,x,y,size,face='mono',color=ivory,align='left',a=1){
 g.globalAlpha=a;g.textAlign=align;g.fillStyle=color
 g.font=face==='mono'?size+'px "DejaVu Sans Mono"':'italic '+size+'px "Playfair Display", "DejaVu Serif"'
 g.fillText(t,x,y)
}
function grid(){
 for(let j=0;j<700;j++)box(rnd()*1280,rnd()*720,1.5,1.5,ivory,rnd()*.32)
}
function bezel(t){
 let x=917,y=353
 g.save();g.translate(x,y);const zoom=1.18-.19*ease(t*1.3);g.scale(zoom,zoom)
 glow(0,0,390,'#882010',.6)
 for(let i=0;i<7;i++)ring(0,0,317-i*6,sand,1,.5-i*.055)
 for(let i=0;i<240;i++){
  const a=i*TAU/240-t*.58,r=i%10?278:253
  poly([[r*cos(a),r*sin(a)],[294*cos(a),294*sin(a)]],i%10?ivory:rust,i%10?1:4,.8)
 }
 for(let j=0;j<14;j++){
  const a=j*TAU/14+t*.9
  let pts=[]
  for(let i=0;i<=60;i++){
   const f=i/60,r=249-157*f,b=a+f*f*1.23
   pts.push([r*cos(b),r*sin(b)])
  }
  poly(pts,j%3?ivory:rust,1.8,.85)
  for(let k=0;k<5;k++)poly(pts.map(([x,y])=>[x*(1-k*.013),y*(1-k*.013)]),sand,1,.25)
 }
 disc(0,0,86,ink);ring(0,0,83,rust,2);ring(0,0,70,sand)
 const b=TAU*(t*1.5-.25)
 ring(0,0,235,rust,4,.95,b-1,b);light(235*cos(b),235*sin(b),7)
 disc(0,0,17+8*cos(6*TAU*t),rust);light(0,0,5)
 g.restore()
}
function chip(t){
 const a=t*1.24-.35, l=.48+.1*sin(t*PI), gap=16+65*sin(PI*t)**2
 const pt=(x,y,z)=>[884+(x*cos(a)-y*sin(a)),390+(x*sin(a)+y*cos(a))*l-z]
 const plate=(x,y,r,z)=>[pt(x-r,y-r,z),pt(x+r,y-r,z),pt(x+r,y+r,z),pt(x-r,y+r,z),pt(x-r,y-r,z)]
 glow(886,352,390,'#872111',.6)
 for(let i=0;i<4;i++){
  const z=(i-1.4)*gap,r=235-i*22
  for(let j=-8;j<=8;j++)for(const sign of [-1,1]){
   const b=pt(sign*r,j*r/9,z)
   if(i===0)poly([b,pt(sign*(r+33),j*r/9,z),pt(sign*(r+33),j*r/9,z-19)],sand,6)
   if(i<3)poly([b,pt(sign*(r-22),j*(r-22)/9,z+gap)],rust,1,.45)
  }
  for(let b=10;b>=0;b-=2)poly(plate(0,0,r,z-b),b?'#282327':'#100f0e')
  poly(plate(0,0,r,z),i===2?rust:ivory,2)
  for(let j=-5;j<=5;j++)for(let k=-5;k<=5;k++){
   const x=j*r/6,y=k*r/6,cell=plate(x,y,r/15,z)
   poly(cell,i===2?rust:sand,0,.06+.32*rnd())
   poly(cell,i===2?rust:ivory,.75,.55)
  }
  if(i===3){
   poly(plate(0,0,74,z),ink);poly(plate(0,0,74,z),ivory,2)
   const p=pt(-64+128*((t*3)%1),0,z)
   poly([pt(-65,0,z),p],rust,3);light(...p,4)
  }
 }
}
function waves(t){
 const a=t*TAU
 glow(866,346,404,'#701509',.35)
 for(let i=0;i<49;i++){
  const phase=i/48,pts=[]
  for(let j=0;j<=120;j++){
   const u=j/120,x=554+730*u,y=357+190*sin(PI*u)**2*sin(10*u+phase*4+a)*cos(phase*2+u*2-a*(mode==='loop'?1:.45))+83*(phase-.5)
   pts.push([x,y])
  }
  poly(pts,i===24?rust:ivory,i===24?4:1,i===24?1:.24+.42*phase)
  if(i%8===0)for(let j=1;j<120;j+=3)disc(...pts[j],1.6,ivory,.85)
  if(i===24&&mode!=='loop')light(...pts[floor(t*119)],6)
 }
 for(let i=0;i<96;i++){
  const h=(6+50*sin(i*.1)**2*(1+sin(i*.22+a)))*.7
  box(484+i*7.5,623-h,2,h,i%4?ivory:rust,.7)
 }
}
function city(t){
 const horizon=327, cx=740
 glow(845,284,470,'#a33119',.7);disc(845,260,116,'#ff5032')
 for(let j=0;j<20;j++)box(715,254+j*6,260,1+j*.17,ink,.68)
 for(let layer=0;layer<3;layer++){
  for(let x=-20;x<1300;){
   const w=16+floor(rnd()*68),h=14+rnd()*95+layer*12
   const y=350+layer*11-h
   box(x,y,w,h,['#63382a','#321e1c','#120f11'][layer])
   for(let i=x+5;i<x+w-3;i+=8)for(let j=y+6;j<350+layer*11;j+=10)if(rnd()>.68)box(i,j,3,3,ivory,.6)
   x+=w+1
  }
 }
 box(0,372,1280,350,ink)
 const point=(x,z,y=0)=>[cx+600*x/z,357+(880-600*y)/z]
 for(let x of [-1,1]){
  for(const v of [2.1,2.3,3.7,4,6,9])poly([point(v*x,60),point(v*x,1)],v===2.3?rust:sand,v===2.3?3:1,.7)
 }
 for(let j=32;j>=0;j--){
  const z=1+(j+2-(t*8%2))*2.8
  poly([point(0,z),point(0,z+1)],ivory,7/z+.65)
  for(let sign of [-1,1]){
   poly([point(sign*2.65,z),point(sign*2.65,z+1.3)],rust,19/z,.8)
   if(j%2===0){
    const p=point(sign*3,z,3)
    poly([point(sign*3,z),p,point(sign*2.45,z,3.1)],sand,7/z+.5)
    light(...point(sign*2.45,z,3.1),13/z+.65)
   }
  }
 }
 for(let j=0;j<105;j++){
  const x=rnd()*1280,y=390+330*rnd(),col=x<cx?1:-1
  if(abs(x-cx)>(y-357)*2.1)poly([[x,y],[x-col*(y-357)*.12,y+(y-357)*.04]],sand,.8,.5)
 }
 const shade=g.createLinearGradient(0,0,680,0)
 shade.addColorStop(0,ink);shade.addColorStop(.55,"#08080ae6");shade.addColorStop(1,'#08080a00');box(0,0,680,720,shade)
}
let cover
function signature(t){
 g.globalAlpha=1;g.drawImage(cover,0,0,1280,1280/3)
 const xy=[[37,363],[505,363],[511,377],[516,341],[524,384],[529,355],[535,363],[653,363]]
 const u=t*1.4
 if(u<1){
  const d=37+616*u
  for(let i=1;i<xy.length;i++)if(d<=xy[i][0]){
   const [x,y]=xy[i-1],[X,Y]=xy[i],k=(d-x)/(X-x)
   g.save();g.globalAlpha=1
   light(d,y+k*(Y-y),3+3*sin(PI*u)**6);g.restore();break
  }
 }
 const phase=TAU*t
 for(let i=0;i<(mode==='cover'?1:2);i++){
  const b=phase+PI*i
  for(const [r,c] of (mode==='cover'?[[240,ivory]]:[[240,ivory],[232,rust]])){
   ring(940,179,r,c,1.6,.85,b-.49,b)
   light(940+r*cos(b),179+r*sin(b),i?2:3)
  }
 }
}
function frame(sec){
 g.setTransform(scale,0,0,scale,0,0);seed=7
 box(0,0,W,H,ink)
 if(mode==='cover')return signature(sec/8)
 const i=Math.min(4,floor(sec/6)),t=sec/6-i
 grid()
 if(i===4){
  g.save();g.translate(0,133);g.beginPath();g.rect(0,0,1280,1280/3);g.clip();signature(t);g.restore()
  title('JAMMULA UDAY KIRAN     /     GUNTUR, INDIA',640,95,21,'mono',sand,'center')
  title('github.com/Udaykiranjammula-alpha',640,640,29,'mono',ivory,'center')
 }else{
  ;[bezel,chip,waves,city][i](t)
  const [label,heading,first,second]=[
   ['01    /    TIME','Signal','One ESP32. One inference.','22 microseconds.'],
   ['02    /    COMPUTE','Two chips','The round trip took 3,754 µs.','Time for 170 local runs.'],
   ['03    /    VOICE','Sorzor','Four readings above the line.','Then listen for “Hey Zor”.'],
   ['04    /    PLACE','Amaravati','A street at dusk.','A city built in code.']
  ][i]
  const reveal=mode==='loop'?1:ease((t-.02)/.18),x=64
  title(label,x,91,23,'mono',rust)
  title(heading,x,335+18*(1-reveal),i===3?87:104,'display',ivory,'left',reveal)
  const alpha=mode==='loop'?1:ease((t-.12)/.22)
  title(first,x,423,25,'mono',ivory,'left',alpha)
  title(second,x,467,25,'mono',ivory,'left',alpha)
  title('JAMMULA UDAY KIRAN',x,647,22,'mono',sand)
  if(mode!=='loop'){box(64,680,1152,1.3,sand,.35);box(64,679,1152*sec/30,3,rust);light(64+1152*sec/30,680,2)}
 }
 if(mode==='loop')return
 const fade=1-ease(Math.min(t*12,(1-t)*10))
 box(0,0,1280,720,ink,fade)
}
function audio(){
 const rate=44100,n=rate*30,out=Buffer.alloc(44+4*n)
 out.write('RIFF');out.writeUInt32LE(out.length-8,4);out.write('WAVEfmt ',8);out.writeUInt32LE(16,16);out.writeUInt16LE(1,20)
 out.writeUInt16LE(2,22);out.writeUInt32LE(rate,24);out.writeUInt32LE(rate*4,28);out.writeUInt16LE(4,32);out.writeUInt16LE(16,34);out.write('data',36);out.writeUInt32LE(n*4,40)
 const f=m=>440*2**((m-69)/12), tracks=[new Float32Array(n),new Float32Array(n)]
 function note(start,len,key,amp,pan,kind){
  const w=TAU*f(key)
  for(let j=0;j<len*rate;j++){
   const index=Math.floor(start*rate)+j;if(index>=n)break
   const t=j/rate,phi=w*t
   let v
   if(kind==='pad')v=(sin(phi)+.48*sin(phi*1.002)+.22*sin(phi*2))*(1-exp(-t*2))*exp(-t*.38)
   if(kind==='bell')v=(sin(phi)+.32*sin(phi*2.01)*exp(-3*t)+.09*sin(phi*3.96))*(1-exp(-t*160))*exp(-t*2.9)
   if(kind==='kick')v=sin(2*PI*(51*t+3.8*(1-exp(-31*t))))*exp(-10*t)
   v*=amp*clamp((len-t)*5)
   tracks[0][index]+=v*(1-pan);tracks[1][index]+=v*pan
  }
 }
 const chords=[[38,45,53,60,64],[34,41,53,57,60],[41,48,55,57,64],[36,43,52,55,62],[38,45,53,60,64]]
 for(let i=0;i<5;i++){
  const c=chords[i]
  c.forEach((k,j)=>note(i*6+j*.035,7,k,j?.125:.29,[.5,.3,.7,.38,.62][j],'pad'))
  for(let j=0;j<16;j++){
   if(i===4&&j>5)break
   if(j%4===0&&i!==4)note(i*6+j*.375,.65,0,.40,.5,'kick')
   if(j%2&&i!==2&&i!==3)continue
   let k=c[[2,3,4,2,3,1,4,3][j%8]]+12
   for(let echo=0;echo<3;echo++)note(i*6+j*.375+.28*echo,2,k,.145*.33**echo,.5+.25*cos(j+echo*PI),'bell')
  }
 }
 for(let j=0;j<n;j++)for(let c=0;c<2;c++){
  let val=Math.tanh(tracks[c][j]*1.9)*clamp((n-j)/(rate*2))*clamp(j/600)
  out.writeInt16LE(Math.round(30500*val),44+j*4+c*2)
 }
 writeFileSync('score.wav',out)
}
async function main(){
 if(mode==='audio')return audio()
 cover=await loadImage(join(__dirname,'../mobile/cover.jpg'))
 const count=mode==='film'?900:mode==='cover'?200:mode==='loop'?150:5
 for(let i=0;i<count;i++){
  frame(mode==='film'?i/30:mode==='cover'?i/25:mode==='loop'?6*Number(process.argv[4])+i/25:i*6+3.4)
  if(mode==='poster'){writeFileSync('/tmp/act'+i+'.png',canvas.toBuffer('image/png'));continue}
  if(!process.stdout.write(canvas.data()))await once(process.stdout,'drain')
 }
}
main().catch(e=>{console.error(e);process.exitCode=1})
