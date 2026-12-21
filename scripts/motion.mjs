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
 const only=process.argv.find(arg=>arg.startsWith("--only="))
 if(only && name!==only.slice(7))return
 if(process.argv.includes('--print') && !['dial','lab','dusk','reel'].includes(name))return
 if(process.argv.includes('--studio') && !['wake','vinyl','arena','curb'].includes(name))return
 const dir=mkdtempSync(join(tmpdir(),'profile-motion-'))
 try{
  const svg=execFileSync('ffmpeg',['-hide_banner','-decoders'],{encoding:'utf8'}).includes('librsvg')
  for(let i=0;i<count;i++){
   s='';rect(0,0,800,h,black);fn(i/count)
   writeFileSync(join(dir,i+'.svg'),'<svg xmlns="http://www.w3.org/2000/svg" width="800" height="'+h+'" viewBox="0 0 800 '+h+'">'+s+'</svg>')
   if(!svg)execFileSync('rsvg-convert',[join(dir,i+'.svg'),'-o',join(dir,i+'.png')])
  }
  const ff=args=>execFileSync('ffmpeg',['-v','error','-y','-filter_complex_threads','1',...args],{stdio:'inherit'})
  ff(['-framerate','25','-i',join(dir,svg?'%d.svg':'%d.png'),'-filter_complex','split[a][b];[a]palettegen=max_colors='+(name==='reel'?24:128)+'[p];[b][p]paletteuse=dither=none:diff_mode=rectangle','-loop','0','motion/'+name+'.gif'])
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

// Short, self-contained teaching examples. No private data or recorded model results.
function wake(t){
 header('SORZOR / WAKE MODE','SAMPLE SIGNAL')
 const data=[700,2200,540,1100,1800,1900,1400,2000,2100,1800,2000,900]
 const p=Math.min(11.98,t*14),i=Math.floor(p)
 let run=0
 for(let j=0;j<=i;j++) run=run===4?4:data[j]>1600?run+1:0
 for(let j=0;j<12;j++){
  const x=62+j*61,v=data[j]
  rect(x-20,115,40,164,'#191a1d',5)
  rect(x-20,279-v*.07,40,v*.07,j>i?dim:v>1600?red:silver,5)
 }
 line('M32 167H766',white,2)
 text(33,105,'Threshold  1,600',21,silver)
 text(766,105,'Level  '+data[i].toLocaleString('en-US'),21,white,'end')
 const x=62+61*Math.min(11,i+ease((p-i-.72)/.28))
 line('M'+x+' 290v9',white,5)
 for(let j=0;j<4;j++)rect(36+j*53,330,44,14,j<run?red:dim,6)
 text(264,347,run+' / 4',23,white)
 text(765,348,run===4?'Speech detected':run?'Counting':'Listening',32,white,'end','serif')
}
function vinyl(t){
 header('ZOR MUSIC / SYNC','PLAYBACK STUDY')
 const sec=t*8,paused=sec>=3&&sec<5,elapsed=sec<3?sec:sec<5?3:sec-2
 const a=elapsed*2*Math.PI/3
 dot(172,225,124,dim);dot(172,225,121,'#121215')
 for(let i=51;i<120;i+=5)line('M'+(172-i)+' 225a'+i+' '+i+' 0 1 1 '+2*i+' 0a'+i+' '+i+' 0 1 1 -'+2*i+' 0',i%2?'#37383d':'#25262b',1.4)
 dot(172,225,46,red);dot(172,225,6,black)
 dot(172+33*Math.cos(a),225+33*Math.sin(a),5,white)
 for(let k=0;k<2;k++)line('M'+(172+60*Math.cos(a+k*Math.PI))+' '+(225+60*Math.sin(a+k*Math.PI))+'L'+(172+110*Math.cos(a+k*Math.PI))+' '+(225+110*Math.sin(a+k*Math.PI)),silver,3,.7)
 line('M322 130L294 257L253 287',silver,7);dot(322,130,14,white);dot(322,130,6,black)
 line('M249 289l14 -10',white,13)
 const words=['Streetlights fade','The river turns','Morning breaks']
 for(let j=0;j<3;j++){
  const active=Math.floor(elapsed/2)===j
  text(404,148+j*54,words[j],36,active?white:'#74767e','start','serif')
  if(active)rect(378,122+j*54,5,32,red,2)
 }
 line('M381 301H753',dim,5)
 line('M381 301h'+(elapsed*62),red,5);dot(381+elapsed*62,301,6,white)
 text(378,349,paused?'PAUSED':'PLAYING',22,paused?red:white)
 text(760,349,'00:0'+Math.floor(elapsed)+' / 00:06',21,silver,'end')
}
function arena(t){
 header('ZOR AI / MODEL RACE','SIMULATED')
 const now=Math.min(t*8,6),x=s=>165+s*94
 for(let j=0;j<=6;j++){
  line('M'+x(j)+' 111V272',dim,1)
  text(x(j),306,j+'s',20,silver,'middle')
 }
 for(let j=0;j<2;j++){
  const y=150+88*j,start=j?2:1,end=j?4:5
  text(33,y+9,'Model '+(j?'B':'A'),24,white)
  line('M165 '+y+'H'+x(start),silver,3)
  rect(x(start),y-17,(end-start)*94,34,'#292a2d',5)
  if(now>start)rect(x(start),y-17,(Math.min(now,end)-start)*94,34,j?red:white,5)
  if(now>=end)text(x(end)+14,y+8,'Done',22,white)
 }
 line('M'+x(now)+' 98V273','#ffe4b1',2);dot(x(now),98,5,white)
 text(34,359,now<1?'One prompt, two models':now<4?'A starts first':'B finishes first',32,white,'start','serif')
 text(766,359,now.toFixed(1)+' s',24,silver,'end')
}
function curb(t){
 header('AMARAVATI / EXIT','DESIGN STUDY')
 const x=136+302*ease(t/.44),parked=t>=.44
 rect(35,109,731,175,'#18191d',8)
 for(let i=0;i<10;i++)rect(49+i*73,137,36,4,'#57585e')
 for(let i=0;i<18;i++)rect(34+i*41,294,38,19,'#47484b',2)
 text(36,350,'WALL',21,silver)
 rect(x-81,183,162,78,red,20)
 rect(x-51,186,85,72,'#480e14',13)
 rect(x-32,189,48,66,'#d42a24',8)
 for(let j of [194,242]){rect(x+72,j,6,10,white,3);rect(x-80,j,5,10,'#ffb4a1',2)}
 line('M'+(x+47)+' 194h15m-15 56h15','#ffb2a3',2)
 if(parked){
  line('M438 264V301',red,2)
  line('M428 294l20 20m-20 0l20 -20',white,4)
  line('M438 180V128H617',silver,2)
  dot(438,128,20,red,.3)
  if(t>.56)packet(438+179*ease((t-.69)/.23),128,white)
 }
 text(765,362,!parked?'Approach':t<.56?'Check both sides':t<.69?'Exit on open side':'Walk clear',33,white,'end','serif')
}
if(!process.argv.includes('--calendar')){
 render('wake',wake,386,175)
 render('vinyl',vinyl,388,200)
 render('arena',arena,392,200)
 render('curb',curb,398,175)
}

// 170 marks, one for each complete local run that fits in the measured wait.
function dial(t){
 const tau=2*Math.PI,us=Math.round(3754*Math.min(1,t/.775)),runs=Math.floor(us/22)
 const polar=(r,a)=>[204+r*Math.cos(a),200+r*Math.sin(a)]
 for(const r of [116,150,171])line('M'+(204-r)+' 200a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 -'+2*r+' 0','#383432',1)
 for(let j=0;j<170;j++){
  const a=tau*j/170-Math.PI/2
  line('M'+polar(j%10?131:119,a)+'L'+polar(143,a),j<runs?white:'#4b4744',j%10?2:3)
  if(j%10===0)dot(...polar(160,a),2.3,red)
 }
 packet(...polar(150,us/3754*tau-Math.PI/2),red)
 text(204,213,runs,78,white,'middle','serif')
 text(204,250,'LOCAL RUNS',19,silver,'middle')
 text(410,84,'ESP32  /  TIME STUDY',22,red)
 text(407,162,'One reply.',60,white,'start','serif')
 text(410,213,'22 µs per local run',24,silver)
 line('M412 247H755',dim,4)
 line('M412 247h'+343*us/3754,red,4)
 text(411,292,us.toLocaleString('en-US')+' / 3,754 µs',26,white)
 text(411,340,us===3754?'14 µs left':'Slowed replay',22,silver)
}
function lab(t){
 header('REDMI 7A','THREE SETUPS')
 const stage=Math.floor(t*3),f=t*3-stage
 rect(95,119,152,251,silver,20);rect(99,123,144,243,black,17)
 line('M155 135h32M151 352h40',silver,4)
 for(let j=0;j<4;j++){
  const r=25+j*11
  line('M'+(171-r)+' 232a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 -'+2*r+' 0',j===2?red:dim,1.5)
 }
 dot(171,232,12,red);dot(171,232,5,white)
 const a=t*Math.PI*6
 dot(171+47*Math.cos(a),232+47*Math.sin(a),4,white)
 text(171,324,['DNS','SYNC','ALERT'][stage],20,white,'middle')
 const labels=['AdGuard Home','Syncthing','Camera'],subs=['Filter a DNS query','Sync a file','Send a motion alert']
 for(let j=0;j<3;j++){
  const y=149+j*94, on=stage===j
  const path='M247 243H303Q326 243 326 '+(243+(j-1)*24)+'V'+(243+(j-1)*70)+'Q326 '+y+' 350 '+y+'H412'
  line(path,on?red:dim,2)
  dot(412,y,6,on?white:dim)
  text(450,y-1,labels[j],33,on?white:silver,'start','serif')
  text(450,y+30,subs[j],20,on?red:silver)
  if(on){
   const p=ease(f/.86)
   const x=p<.32?247+p/.32*79:p<.68?326:326+(p-.68)/.32*86
   packet(x,243+(y-243)*Math.max(0,Math.min(1,(p-.32)/.36)),white)
  }
 }
}
// Original landscape drawn in layers. Smooth looping positions are periodic.
function dusk(t){
 const a=2*Math.PI*t, sun=556+3*Math.cos(a), sy=136+12*Math.sin(a)
 s+='<defs><linearGradient id="twilight" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#080708"/><stop offset="1" stop-color="#bc4c32"/></linearGradient></defs>';rect(0,0,800,245,"url(#twilight)")
 let seed=1951
 function random(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let j=0;j<90;j++)dot(random()*800,random()*164,.45+random()*.65,silver,.6)
 dot(sun,sy,87,'#45120f');dot(sun,sy,82,red)
 for(let j=0;j<12;j++)line('M'+(sun-83)+' '+(sy+13+j*6)+'h166',black,1+j*.16,.67)
 function crest(x,k){return 187+14*k+Math.sin(x*.015+k*3)*19+Math.cos(x*.033+k)*7+Math.sin(x*.07)*2}
 for(let k=0;k<3;k++){
  let d='M0 255'
  for(let x=0;x<=800;x+=4)d+='L'+x+' '+crest(x,k)
  s+='<path d="'+d+'V255Z" fill="'+['#4d3933','#2c2120','#100f0f'][k]+'"/>'
  for(let x=0;x<800;x+=4)line('M'+x+' '+crest(x,k)+'l-6 '+(1+random()*16),white,.7,.32)
 }
 rect(0,246,800,144,'#130f10')
 for(let j=0;j<225;j++){
  const x=random()*800,y=248+random()*136
  line('M'+x+' '+y+'h'+(2+random()*36),silver,.65,.28)
 }
 for(let j=0;j<18;j++){
  const y=250+j*7, x=550+Math.sin(j*11+a)*14
  line('M'+(x-8-j*.75)+' '+y+'h'+(16+j*1.5),j%4?red:white,1.65,.85)
 }
 function palm(x,y,h){
  s+='<path d="M'+(x-6)+' '+y+'q20 -'+h/2+' 0 -'+h+'q28 '+h/2+' 13 '+h+'Z" fill="#080707"/>'
  for(let j=0;j<10;j++){
   const b=j*Math.PI/5,w=Math.cos(b)*h*.42,v=(Math.sin(b)*.24+.08)*h
   for(let i=0;i<28;i++){
    const p=i/28,xx=x+w*p,yy=y-h+v*p-h*.46*p*(1-p)
    line('M'+xx+' '+yy+'l'+w*.08+' '+(3+Math.sin(p*Math.PI)*h*.1),black,2.2)
   }
  }
 }
 s+='<path d="M0 229Q240 232 437 390H0Z" fill="#080707"/>'
 for(let j=0;j<130;j++){
  const x=random()*365,y=232+x*x*.00082
  line('M'+x+' '+y+'l'+(random()*12-6)+' -'+(random()*24),black,2)
 }
 palm(151,288,190);palm(80,266,141);palm(213,309,146)
 for(let j=0;j<3;j++){
  const x=302+j*36+45*Math.sin(a),y=104-13*j+8*Math.cos(a)
  const h=6*Math.sin(4*a+j)
  line('M'+(x-10)+' '+(y-h)+'q6 -2 10 '+h+'q4 '+(-2-h)+' 10 '+(-h),white,1.5)
 }
 text(29,344,'Gaddamunugu',42,white,'start','serif')
 text(31,372,'ANDHRA PRADESH',16,silver)
 line('M23 52V23H52M748 23H777V52M748 366H777V337',white,2)
}
if(!process.argv.includes('--calendar')){
 render('dial',dial,400,200)
 render('lab',lab,410,225)
 render('dusk',dusk,390,156)
}

// A compact projectionist's title card for the standalone animation index.
function reel(t){
 const a=t*2*Math.PI
 for(let i=0;i<21;i++){
  rect(i*40-5,14,22,11,'#494442',2)
  rect(i*40-5,265,22,11,'#494442',2)
 }
 const x=153,y=145
 dot(x,y,108,dim);dot(x,y,105,black);dot(x,y,96,white);dot(x,y,90,'#ac9f8c')
 for(let j=0;j<6;j++){
  const b=a/3+j*Math.PI/3,u=x+61*Math.cos(b),v=y+61*Math.sin(b)
  dot(u,v,23,white);dot(u,v,19,black)
 }
 dot(x+101*Math.cos(a),y+101*Math.sin(a),4,red);dot(x,y,29,black);dot(x,y,18,red);dot(x,y,7,white)
 text(302,90,'JAMMULA UDAY KIRAN',24,silver)
 text(294,170,'In Motion',86,white,'start','serif')
 line('M302 209H746',dim,3);line('M302 209h'+444*t,red,3)
 dot(302+444*t,209,5,white)
}
if(!process.argv.includes('--calendar'))render('reel',reel,290,150)
