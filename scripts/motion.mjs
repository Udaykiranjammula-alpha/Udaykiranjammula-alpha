// Standalone SVG frames rendered to GIF. Use --calendar in the scheduled job.
import {readFileSync, mkdtempSync, writeFileSync, rmSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const days=JSON.parse(readFileSync('data/contributions.json','utf8')).days.slice(-84)
const weeks=Array.from({length:12},(_,i)=>days.slice(7*i,7*i+7))
const date=d=>new Date(d.date+'T00:00:00Z').toLocaleString('en-GB',{day:'2-digit',month:'short',timeZone:'UTC'})
let s=''
const red='#ff4337',white='#fff5df',silver='#bbc0ca',dim='#36383c',black='#070708'
const sum=ds=>ds.reduce((a,d)=>a+d.count,0)
function text(x,y,label,size=24,color=white,anchor='start',family='monospace'){
 s+='<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'" text-anchor="'+anchor+'" font-family="'+family+'">'+label+'</text>'}
function rect(x,y,w,h,color,r=0){s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+color+'"/>'}
function line(d,color=dim,w=2,opacity=1){s+='<path d="'+d+'" fill="none" stroke="'+color+'" opacity="'+opacity+'" stroke-width="'+w+'" stroke-linecap="round"/>'}
function dot(x,y,r,c,opacity=1){s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" opacity="'+opacity+'"/>'}
function header(a,b){dot(37,41,7,red);text(60,49,a,23);text(766,49,b,22,silver,'end');line('M32 76H768')}
function ease(x){let t=Math.min(1,Math.max(0,x));return t*t*(3-2*t)}
function heat(t){
 header('GITHUB / 12 WEEKS',date(days[0])+' – '+date(days.at(-1)))
 let p=t*12,i=Math.floor(p),k=11-i,f=ease((p-i-.64)/.36),active=k===0?(f<.5?0:11):k-f
 const w=weeks[k]
 text(34,145,sum(days).toLocaleString('en-US'),62,white,'start','serif')
 text(34,181,'CONTRIBUTIONS',21,silver)
 text(767,137,sum(w)+' in 7 days',33,white,'end','sans-serif')
 text(767,178,date(w[0])+' – '+date(w[6]),23,red,'end')
 for(let j=0;j<7;j++){
  let day=new Date(days[j].date+'T00:00:00Z').toLocaleString('en-GB',{weekday:'short',timeZone:'UTC'})
  text(32,241+j*39,day,21,silver)
  for(let c=0;c<12;c++){
   let n=weeks[c][j].count
   rect(102+c*56,218+j*39,46,30,['#23252a','#68242e','#ad2934','#fc4435','#ffd49d'][[1,5,10,20].filter(v=>n>=v).length],5)
  }
 }
 let x=97+active*56
 line('M'+x+' 210h56v282h-56Z',white,2.7,k===0?Math.abs(1-2*f):1)
 for(let i=0;i<5;i++){rect(34+i*150,529,22,22,['#23252a','#68242e','#ad2934','#fc4435','#ffd49d'][i],4);text(67+i*150,549,['0','1–4','5–9','10–19','20+'][i],22)}
}
function packet(x,y,c){for(let i=3;i>0;i--)dot(x,y,5+i*5,c,.07);dot(x,y,7,c);dot(x,y,3,white)}
function chip(x,y,label){
 for(let j=0;j<8;j++){for(let a of [-1,1]){rect(x+a*75-6,y-57+j*16,12,6,silver,2);rect(x-57+j*16,y+a*75-6,6,12,silver,2)}}
 rect(x-69,y-69,138,138,'#525359',11);rect(x-66,y-66,132,132,'#141519',9)
 text(x,y-8,'ESP32',24,white,'middle');text(x,y+30,label,20,silver,'middle')
}
function radio(t){
 header('01 / ESP-NOW','16 → 16 → 4')
 chip(135,211,'LOCAL');chip(665,211,'WORKER')
 for(let j=0;j<8;j++){
  dot(58+22*j,338,6,white);dot(588+22*j,338,6,red)
 }
 text(400,125,'INPUT VECTOR',20,silver,'middle');text(400,311,'8 ACTIVATIONS',20,silver,'middle')
 line('M230 170H570l-11 -9m11 9 -11 9M570 255H230l11 9m-11 -9 11 -9',dim,3)
 for(let j=0;j<8;j++){
  let a=ease((t-j*.012)/.34),b=ease((t-.5-j*.012)/.34)
  if(a>0&&a<1)packet(230+340*a,170,red)
  if(b>0&&b<1)packet(570-340*b,255,white)
 }
 text(400,220,'2.4 GHz',21,red,'middle')
}
function phone(t){
 header('02 / LLAMA.CPP','LOCAL WI-FI')
 rect(44,120,232,154,silver,9);rect(48,124,224,146,'#111214',8)
 line('M25 288H295',silver,7)
 text(160,205,'Browser',34,white,'middle','serif')
 rect(591,96,148,238,silver,17);rect(595,100,140,230,'#111214',14)
 line('M649 115h32',silver,5);line('M645 314h40',silver,4)
 text(665,189,'Qwen',36,white,'middle','serif');text(665,226,'0.5B',22,silver,'middle')
 for(let j=0;j<4;j++)rect(615+j*26,260,19,9,red,3)
 text(430,136,'PROMPT',20,silver,'middle');text(430,307,'TOKENS',20,silver,'middle')
 line('M297 165H565l-12 -9m12 9 -12 9M565 260H297l12 9m-12 -9 12 -9',dim,3)
 let a=ease(t/.29)
 if(a>0&&a<1)packet(297+268*a,165,red)
 for(let j=0;j<7;j++){let b=ease((t-.36-j*.058)/.27);if(b>0&&b<1)packet(565-268*b,260,white)}
}
function file(t){
 header('03 / FILEDNA','holiday.jpg')
 let x=44+712*(.5-.5*Math.cos(2*Math.PI*t))
 for(let j=0;j<5;j++){
  let xx=46+144*j;rect(xx,119,132,144,'#191a1d',7)
  text(xx+66,176,['25','50','44','46','2D'][j],39,white,'middle')
  text(xx+66,235,'%PDF-'[j],34,red,'middle')
 }
 for(let j=4;j>0;j--)line('M'+x+' 104v174',red,j*5,.055)
 line('M'+x+' 104v174',red,3)
 text(46,328,'EXTENSION   .jpg',24,silver);text(754,328,'HEADER   %PDF-',24,white,'end')
}
function render(name,fn,h,count){
 const dir=mkdtempSync(join(tmpdir(),'profile-motion-'))
 try{
  const svg=execFileSync('ffmpeg',['-hide_banner','-decoders'],{encoding:'utf8'}).includes('librsvg')
  for(let i=0;i<count;i++){
   s='';rect(0,0,800,h,black);fn(i/count)
   writeFileSync(join(dir,i+'.svg'),'<svg xmlns="http://www.w3.org/2000/svg" width="800" height="'+h+'" viewBox="0 0 800 '+h+'">'+s+'</svg>')
   if(!svg)execFileSync('rsvg-convert',[join(dir,i+'.svg'),'-o',join(dir,i+'.png')])
  }
  const ff=args=>execFileSync('ffmpeg',['-v','error','-y','-filter_complex_threads','1',...args],{stdio:'inherit'})
  ff(['-framerate','25','-i',join(dir,svg?'%d.svg':'%d.png'),'-filter_complex','split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=none:diff_mode=rectangle','-loop','0','motion/'+name+'.gif'])
 }finally{rmSync(dir,{recursive:true,force:true})}
}
render('weeks',heat,584,360)
if(!process.argv.includes('--calendar')){
 render('radio',radio,382,150)
 render('phone',phone,369,150)
 render('header',file,374,150)
}

// ZOR wordmark. The signal is decorative, not recorded telemetry.
function zor(t){
 const a=2*Math.PI*t
 for(let j=-8;j<=8;j++){
  let d=''
  for(let x=0;x<=800;x+=4){
   const u=(x-400)/400, amp=Math.sin(u*Math.PI/2)**4
   const y=147+j*4+amp*(68*Math.sin(9*u+j*.23)+19*Math.sin(17*u))
   d+=(x?'L':'M')+x+' '+y.toFixed(1)
  }
  line(d,j===0?white:red,j===0?2:1.2,.8-Math.abs(j)*.055)
 }
 line('M190 83H304L190 211H304M503 211V83H575C628 83 628 150 575 150H503M552 150L613 211',white,13)
 for(let i=0;i<100;i++){
  const b=i*Math.PI/50,r=67
  dot(403+r*Math.cos(b),147+r*Math.sin(b),2.1+1.7*(.5+.5*Math.cos(b-a)),white)
 }
 const x=403+86*Math.cos(a),y=147+31*Math.sin(a)
 line('M317 147a86 31 0 1 1 172 0a86 31 0 1 1 -172 0',red,1.6)
 packet(x,y,red)
}
if(!process.argv.includes('--calendar'))render('zor',zor,294,150)

// Compressed playback of an illustrative CPU trace, in simulated seconds.
function sentinel(t){
 header('SENTINEL / CPU','SIMULATED · 30 s')
 const x=n=>115+n*21, y=n=>315-(n-50)*4
 const load=n=>n<3?62:n<5?90:n<10?61:n<28?90:68
 const now=Math.min(30,t*33), n=Math.floor(now)
 for(const v of [100,85,70,50]){
  text(93,y(v)+7,v+'%',21,silver,'end')
  line('M115 '+y(v)+'H745',v===85?red:dim,1.5)
 }
 for(let j=0;j<=30;j+=5)text(x(j),351,j+'s',20,silver,'middle')
 let trace='M115 '+y(load(0))
 for(let j=1;j<=30;j++)trace+='H'+x(j)+'V'+y(load(j))
 line(trace,white,3)
 line('M325 108H640',red,2)
 text(482,100,'15 seconds',19,white,'middle')
 line('M640 110V315',silver,1,.5)
 line('M'+x(now)+' 113V315',red,2)
 packet(x(now),y(load(n)),red)
 const state=n<3?'Watching':n<5?'Brief spike':n<10?'Timer reset':n<25?'Above threshold':n<28?'Warning':'Resolved'
 const held=n<3||n>=28?0:n<5?n-3:n<10?0:n-10
 text(37,414,state,30,n>=25&&n<28?red:white,'start','sans-serif')
 text(766,413,load(n)+'% CPU  /  '+held+' s held',24,silver,'end')
}
if(!process.argv.includes('--calendar'))render('sentinel',sentinel,450,225)
