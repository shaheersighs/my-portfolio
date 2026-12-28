(()=>{
const root=document.getElementById('sh-ideas'),q=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
const work=q('#sh-work'),track=q('.project-track'),panels=all('.project-panel');
const previousProject=q('.previous-project'),nextProject=q('.next-project'),projectStatus=q('.project-status');
let selected=0;
let lastQuill=-1;
const quill=q('.feather canvas');
const space=q('.space'),nav=q('nav'),menu=q('.hamburger'),sky=q('.sky'),ctx=sky.getContext('2d'),canvas=q('.face canvas'),art=canvas.getContext('2d'),img=q('.portrait img'),face=q('.face'),pause=q('.pause');
const options={accent:'#D6C877',light:'#E8DFA4',network:100,speed:100,detail:110,motion:!matchMedia('(prefers-reduced-motion: reduce)').matches};
let seed=732;function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
let w=0,h=0,nodes=[],mouse=null,seconds=0,previous=0,lastDraw=-1,lastDigits=-1,mix=0,ready=false;
const clamp=v=>Math.max(0,Math.min(1,v));
let contentLeft=0,contentWidth=1;
function resize(){
w=space.clientWidth;h=space.clientHeight;
if(!w||!h)return;

// Follow both desktop gutters so the quieter area stays behind the text.
const heroStyle=getComputedStyle(home);
contentLeft=w>=1024?parseFloat(heroStyle.paddingLeft):0;
contentWidth=w>=1024?w-contentLeft-parseFloat(heroStyle.paddingRight):w;
const ratio=Math.min(2,devicePixelRatio||1,Math.sqrt(9000000/(w*h)));
sky.width=Math.round(w*ratio);sky.height=Math.round(h*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);
seed=773;
const step=Math.max(57,Math.min(86,w/11),Math.sqrt(w*h/290))*Math.sqrt(100/options.network);
nodes=[];
for(let y=0;y<h+step;y+=step)for(let x=0;x<w+step;x+=step){
nodes.push({x:x+step*(random()-.5)*.95,y:y+step*(random()-.5)*.95,r:1.2+random()*1.45,a:random()*6.28,b:random()*6.28,c:random()>.40?options.accent:options.light,v:.37+random()*.35});
}
network(step);updateScroll()
}
let radius=128;
function network(step){
if(step)radius=step*1.96;
ctx.clearRect(0,0,w,h);
const t=seconds*options.speed/100;
const travel=clamp(space.scrollTop/Math.max(1,journey.offsetTop-bar.offsetHeight));
const after=clamp((space.scrollTop+bar.offsetHeight-journey.offsetTop-journey.offsetHeight+h)/Math.max(1,h));
const stacked=w<=680||(w<=960&&h<=500&&w>h);
for(const n of nodes){
n.X=n.x+Math.sin(t*n.v+n.a)*25;n.Y=n.y+Math.cos(t*n.v*.88+n.b)*24;
const dx=(n.X-contentLeft)/contentWidth,dy=n.Y/h;
const text=stacked?Math.hypot((dx-.5)*1.9,(dy-.31)*3.6):Math.hypot((dx-.24)*3.5,(dy-.48)*2.6);
const portrait=stacked?Math.hypot((dx-.5)*2.6,(dy-.68)*4.4):Math.hypot((dx-.71)*4,(dy-.48)*2.2);
const coverage=clamp((Math.min(text,portrait)-.51)*2.1);
const minimum=text<portrait ? .17 : .075;
const homeOpacity=minimum+(1-minimum)*coverage;
const margin=clamp((Math.abs(dx-.5)-.24)*3.9);
const timelineOpacity=.14+.62*margin+.11*clamp((.25-dy)*4);
n.o=(homeOpacity*(1-travel)+timelineOpacity*travel)*(1-after)+after*(.12+.47*margin);
if(mouse){let d=Math.hypot(mouse.x-n.X,mouse.y-n.Y);const f=clamp(1-d/165);n.X+=(mouse.x-n.X)*f*.3;n.Y+=(mouse.y-n.Y)*f*.3;n.o=Math.max(n.o,f*.78)}
}
ctx.lineWidth=1;
for(let i=0;i<nodes.length;i++){
const a=nodes[i];
for(let j=i+1;j<nodes.length;j++){
const b=nodes[j],d=Math.hypot(a.X-b.X,a.Y-b.Y);
if(d>radius)continue;
ctx.globalAlpha=.49*(1-d/radius)*Math.sqrt(a.o*b.o);ctx.strokeStyle=a.c;ctx.beginPath();ctx.moveTo(a.X,a.Y);ctx.lineTo(b.X,b.Y);ctx.stroke()
}
ctx.fillStyle=a.c;ctx.globalAlpha=.94*a.o;ctx.beginPath();ctx.arc(a.X,a.Y,a.r,0,Math.PI*2);ctx.fill()
}
ctx.globalAlpha=1
}
const buffer=()=>{let c=document.createElement('canvas');c.width=c.height=1200;return c};
const photo=buffer(),ink=buffer(),digits=buffer(),pc=photo.getContext('2d'),dc=digits.getContext('2d'),ic=ink.getContext('2d');
let glyphs=[],sx,sy;
function prepare(){
if(!img.naturalWidth)return;
pc.clearRect(0,0,1200,1200);pc.save();
pc.scale(.75,.75);pc.translate(300,-283);
const cut=new Path2D('M-6 1477Q53 1455 153 1432Q203 1433 245 1406L318 1387 317 1301Q276 1236 258 1150Q238 1153 242 1115Q207 1084 210 1019L177 1010Q129 923 145 771Q166 617 244 533Q278 453 416 428Q493 388 578 406Q673 395 708 478Q794 545 808 666Q853 718 829 879L832 982 800 1031 781 1078 753 1166Q740 1245 677 1314L678 1361Q731 1367 769 1420L848 1463Q952 1498 972 1531Q1064 1539 1175 1620L1242 1688 1242 2080 -6 2080Z');
pc.clip(cut);pc.drawImage(img,0,0);pc.restore();
pc.globalCompositeOperation='destination-in';
let base=pc.createLinearGradient(0,777,0,1194);base.addColorStop(0,'#000');base.addColorStop(.36,'#000e');base.addColorStop(.8,'#0003');base.addColorStop(1,'#0000');pc.fillStyle=base;pc.fillRect(0,0,1200,1200);
let side=pc.createLinearGradient(0,0,1200,0);side.addColorStop(0,'#0000');side.addColorStop(.18,'#0000');side.addColorStop(.32,'#000');side.addColorStop(.73,'#000');side.addColorStop(.97,'#0000');pc.fillStyle=side;pc.fillRect(0,0,1200,1200);pc.globalCompositeOperation='source-over';
const data=pc.getImageData(0,0,1200,1200),d=data.data;
for(let i=0;i<d.length;i+=4){const lum=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255;d[i]=35+lum*217;d[i+1]=32+lum*214;d[i+2]=19+lum*177;d[i+3]*=.14+.56*(1-lum)}
ic.putImageData(data,0,0);
const cols=options.detail,rows=Math.round(cols*.70);sx=1200/cols;sy=1200/rows;
const mini=document.createElement('canvas');mini.width=cols;mini.height=rows;const mc=mini.getContext('2d');mc.imageSmoothingQuality='high';mc.drawImage(photo,0,0,cols,rows);
const sm=mc.getImageData(0,0,cols,rows).data;glyphs=[];seed=32;
for(let i=0;i<cols*rows;i++){
const k=i*4,x=(i%cols+.5)*sx,y=(Math.floor(i/cols)+.5)*sy,a=sm[k+3]/255,L=(sm[k]*.3+sm[k+1]*.59+sm[k+2]*.11)/255;
const shade=clamp((.95-L)*1.17);
if(a>.04){glyphs.push({x,y,weight:a*(.09+.91*shade),tone:shade,phase:random()*21,fringe:false})}
else if(random()<.105&&Math.hypot((x-600)/600,(y-660)/580)<1&&Math.abs(x-600)>210)glyphs.push({x,y,weight:.29+random()*.58,tone:0,phase:random()*21,fringe:true})
}
ready=true;paintDigits();compose()
}
function paintDigits(){
dc.clearRect(0,0,1200,1200);dc.textAlign='center';dc.textBaseline='middle';dc.font='bold '+(sy*1.04)+'px Menlo,Consolas,monospace';
const sweep=(seconds*.135%1)*1750-220;
for(const g of glyphs){
const wave=Math.max(0,1-Math.abs(sweep-g.y-.27*g.x)/85);
dc.fillStyle=g.fringe?(g.phase>14?options.light:options.accent):wave>.38?(wave>.85?options.light:options.accent):g.tone>.59?'#242117':g.tone>.34?'#776829':options.accent;
dc.globalAlpha=clamp(g.weight*(.93+.07*Math.sin(seconds*2+g.phase))+wave*.14);
const bit=(Math.floor(g.phase+seconds*(g.fringe?1.8:.36)+wave*2)&1)?'1':'0';
dc.fillText(bit,g.x,g.y+(g.fringe?Math.sin(g.phase+seconds*.74)*19:0))
}
dc.globalAlpha=1
}
function compose(){
art.clearRect(0,0,1200,1200);
art.globalAlpha=1-mix;art.drawImage(ink,0,0);art.drawImage(digits,0,0);
if(mix>0){art.globalAlpha=mix;art.drawImage(photo,0,0)}
art.globalAlpha=1
}
const interests=['wrangling data','training models','scribbling code'];
const phrase=q('.words span');
let elapsed=0,interest=0;
function settleWords(){
  elapsed=0;
  phrase.style.opacity='1';
  phrase.style.transform='none';
}
function rotateWords(dt){
  elapsed+=dt;
  const hold=2.65,fade=.29;
  if(elapsed<hold)return;
  if(elapsed>=hold+fade*2){settleWords();return}
  const t=(elapsed-hold)/fade;
  const entering=t>=1;
  if(entering && phrase.dataset.entered!=='yes'){
    interest=(interest+1)%interests.length;
    phrase.textContent=interests[interest];
    phrase.dataset.entered='yes';
  }else if(!entering)phrase.dataset.entered='no';
  const f=Math.abs(t-1);
  const visibility=f*f*(3-2*f);
  phrase.style.opacity=String(visibility);
  phrase.style.transform='translateY('+((entering?1:-1)*(1-visibility)*.24)+'em)';
}
function frame(now){
if(!w||!h){requestAnimationFrame(frame);return}
const delta=Math.min(.05,(now-previous)/1000);previous=now;
if(options.motion){seconds+=delta;if(space.scrollTop<h*.8)rotateWords(delta)}
const target=face.getAttribute('aria-pressed')==='true'?1:0,old=mix;
mix=options.motion?mix+(target-mix)*(1-Math.exp(-delta*7)):target;
if(Math.abs(target-mix)<.003)mix=target;
if(options.motion&&seconds-lastDraw>1/32){network();lastDraw=seconds}
if(ready&&space.scrollTop<h&&options.motion&&seconds-lastDigits>.115&&mix<1){paintDigits();compose();lastDigits=seconds}
if(old!==mix)compose();
if(work.classList.contains('in')&&options.motion&&projectViews[selected]?.visual.dataset.view==='art'){
  if(panels[selected].id==='sh-humanai'&&seconds-lastQuill>.1)drawQuill();
  if(panels[selected].id==='sh-mri'&&seconds-lastBrain>.115)paintBrain();
}
for(const draw of landmarks)draw(delta);
if(journey.classList.contains('in')&&options.motion)moveRouteDot();
if(worldSection.classList.contains('in'))drawWorld(delta);
requestAnimationFrame(frame)
}
function bindReveal(button){
  const set=on=>button.setAttribute('aria-pressed',String(on));
  let hovering=false;
  button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovering=true;set(true)}});
  button.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hovering=false;set(false)}});
  button.addEventListener('click',e=>{
    if(e.pointerType==='mouse'||(hovering&&e.detail>0))return;
    set(button.getAttribute('aria-pressed')!=='true');
  });
  button.addEventListener('blur',()=>set(hovering));
  button.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
}
bindReveal(face);
const toggleKit=q('.kit-toggle'),bioCopy=q('.bio-copy'),kit=q('.kit');
function showKit(open){
  toggleKit.setAttribute('aria-expanded',String(open));
  toggleKit.querySelector('span').textContent=open?'Back to bio':'My toolkit';
  kit.inert=!open;
  bioCopy.inert=open;
  kit.setAttribute('aria-hidden',String(!open));
  bioCopy.setAttribute('aria-hidden',String(open));
}
toggleKit.addEventListener('click',()=>showKit(kit.inert));
toggleKit.addEventListener('keydown',e=>{if(e.key==='Escape')showKit(false)});
const worldSection=q('#sh-contact'),world=q('.world');
bindReveal(world);
const drawWorld=(()=>{
  const c=world.querySelector('canvas').getContext('2d'),rad=Math.PI/180,R=157;
  // Natural Earth 1:110m land via world-atlas, sampled at 1.25 degrees.
  const land=atob('AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPcBAOD/HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA//+P//f/LwgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/v/4/////wcAAAAEAPABAAAAfAAAAAAAAAAAAAAAAAAAAADg9w/4/////wEAAP4AAAAAAAAA+AAAAAAAAAAAAAAAAAAAAIAG+Of//////wAAAHwGAAAAAAAAAAMAAAAAAAAAAAAAAACABwAc/4P//////wAAADAAAAAAQAAAAD4AAAAAAAAAAAAAAAAAfMbDcQAA/v///wAAAAAAAADABwAA//8HAMAPAAAAAAAAAABgAAAAAAAA/P///wAAAAAAAABwAADg//8AAAAAAAAAAAAAAADwG457dwcA8P//HwAAAAAAAAAYAAD///9/eAAAAAAAAAAAAAD4/g0H/w8A8P//PwAAAAAAAAAOgOv/////fwD/AAAAAAA/AAAA/B84/v8A8P//LwAAAAD4AAAA4PP//////////wAAAOD///H/+D/3cPgDoP//DwAAAID/BwAAx/v/////////P4AA/P///////////////////////w8AAOcBAAgAAAAAAAAAAAAAgP///////////////////////wcAACYAAAQAAAAAAAAAAAAAgf///////////////////////wMM8AAAAAAAAAAAAAAAAAAAIID/////////e+wPwH8AgA8AAP/5z/////////////////8/ANH///////9/AIALgD8AAAAAwH/+//////////////////9/APj///////8fADwAAD8AAAAA8D/+//////////////////sPAPC/+f////8fAPwAADgAAAAA8D/+////////////////D/wBAMCfAP////8PAPwYAAAAAAAA8H/4//////////////9/DgcAAAAcAOD///8/APw/AAAAAAAQAB7w//////////////8BgAMAAAACAMD/////Afh/AAAAAAA4gBz+/////////////38A4AMAAMAAAMD/////B/z/AAAAAABwwAb+/////////////x8A8AEAAAAAAAD/////P///AwAAAADmgOH//////////////z8A4AAAAAAAAAD+////P/7/BwAAAAD28P////////////////8D4AAAAAAAAAD8////f/7/BwAAAADz+f////////////////8HIAAAAAAAAAD6////////BAAAAABw/v////////////////8EAAAAAAAAAADo//////8jHgAAAACA//////////////////8MAAAAAAAAAADQ//////8OPgAAAADw//////////////////8AAAAAAAAAAADg//////+PIAAAAADA////v////////////38EAAAAAAAAAADg////////AAAAAACA//v/zD/8/////////z8AAAAAAAAAAADg//////8bAAAAAACA//N/gD///////////x8GAAAAAAAAAADw//////8AAAAAAAD+B8c/AD/+/////////wcPAAAAAAAAAADg//////8AAAAAAAD+gx4/DH74/////////wABAAAAAAAAAADg/////x8AAAAAAAD+gbCn///8////////fQABAAAAAAAAAADg/////w8AAAAAAAD/gCDn///4//////9/MgADAAAAAAAAAADA/////w8AAAAAAAD+AADm/3/4//////8/cIABAAAAAAAAAADA/////wcAAAAAAAA44AHC///5////////4+ABAAAAAAAAAACA/////wcAAAAAAACI/wEA4P//////////4OgAAAAAAAAAAAAA/////wMAAAAAAAD4/wAA4P//////////ADYAAAAAAAAAAAAA/P///wEAAAAAAAD+/wEA8P//////////AQcAAAAAAAAAAAAA+P//fwAAAAAAAAD//w8P8P//////////AQEAAAAAAAAAAAAAyP//fwAAAAAAAAD//3//////////////AQAAAAAAAAAAAAAA0P+PYQAAAAAAAAD//////z//////////AwAAAAAAAAAAAAAAoP8HwAAAAAAAAMD/////83/+////////AQAAAAAAAAAAAAAAIP8DwAAAAAAAAOD/////5//I////////AAAAAAAAAAAAAAAAQP4DgAAAAAAAAPD/////z/+A////////AAAAAAAAAAAAAAAAAPwDAAIAAAAAAPD/////z/8ZwP////9/AQAAAAAAAAAAAAAAAPgDQAAAAAAAAPj/////j/9/gP////8fAQAAAAAAAAAAAAAAAPADEAMAAAAAAPz/////v///AP9//P8DAAAAAAAAAAAAAAAAAPADAwwAAAAAAPj/////P/9/APw//B8AAAAAAAAAAAAIAAAAAPCHA8AAAAAAAPj/////P/4/APwP+J8BAAAAAAAAAAAAAAAAAMD/A0YEAAAAAPj/////f/4fAPwH+B8AAwAAAAAAAAAAAAAAAAD/AQAAAAAAAPj/////f/wHAPgD8D8AAwAAAAAAAAAAAAAAAADgHwAAAAAAAPj///////wDAPgAwH8AAQAAAAAAAAAAAAAAAADAHwAAAAAAAPz//////30AAPAAwH8AAAAAAAAAAAAAAAAAAAAAHAAAAAAAAPj//////wsAAPAAgH4AAQAAAAAAAAAAAAAAAAAAGEAAAAAAAPj//////wMBAPAAgHwAAAAAAAAAAAAAAAAAAAAAGPAhAAAAAPD///////cBAOAAgDiABAAAAAAAAAAAAAAAAAAAIPl/AAAAAOD///////8AAGABABBAFAAAAAAAAAAAAAAAAAAAgP7/AQAAAMD///////8AAAABgAAAHAAAAAAAAAAAAAAAAAAAAPz/AQAAAID///////8AAAABAAEgCAAAAAAAAAAAAAAAAAAAAPz/HwAAAAD/8P///38AAAAAAANgAAAAAAAAAAAAAAAAAAAAAPz/fwAAAAAAoP///z8AAAAAYAd4AAAAAAAAAAAAAAAAAAAAAPz/fwAAAAAAAP///x8AAAAAwAY8AAAAAAAAAAAAAAAAAAAAAP7//wAAAAAAAP///w8AAAAAgAc+AAAAAAAAAAAAAAAAAAAAAP///wAAAAAAAP///wcAAAAAgIM/TwAAAAAAAAAAAAAAAAAAAP///wEAAAAAgP///wMAAAAAAIc/QAQAAAAAAAAAAAAAAAAAgP///w8AAAAAgP///wEAAAAAAA6fAUQAAAAAAAAAAAAAAAAAAP////8AAAAAAP///wAAAAAAAB6ewuwDAgAAAAAAAAAAAAAAgP////8DAAAAAP7//wAAAAAAABwAAvAPAgAAAAAAAAAAAAAAgP////8PAAAAAPz/fwAAAAAAABAAAMCfAQAAAAAAAAAAAAAAAP////8PAAAAAPz//wAAAAAAAOADAIA/MAAAAAAAAAAAAAAAAP7///8PAAAAAPz/fwAAAAAAAAAPAMBngAAAAAAAAAAAAAAAAP7///8PAAAAAPz//wAAAAAAAAAACABAAAAAAAAAAAAAAAAAAPz///8HAAAAAPj//wAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAPz///8DAAAAAPj//wAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAPj///8BAAAAAPz//4AAAAAAAAAAAB8GAAAAAAAAAAAAAAAAAPj///8BAAAAAPz//8EAAAAAAAAAIB8OAAAAAAAAAAAAAAAAAPD///8BAAAAAP7//+AAAAAAAAAA+B8OACAAAAAAAAAAAAAAAMD///8BAAAAAP7/f/gAAAAAAAAA/H8eAAAAAAAAAAAAAAAAAID///8AAAAAAP7/H/gAAAAAAAAA/P8fAABAAAAAAAAAAAAAAAD///8AAAAAAPz/D3AAAAAAAAAA/v8/AAAAAAAAAAAAAAAAAAD///8AAAAAAPj/D3gAAAAAAADA//9/AAgAAAAAAAAAAAAAAAD//38AAAAAAPj/DzgAAAAAAADw////AAAAAAAAAAAAAAAAAAD//x8AAAAAAPD/DzgAAAAAAAD4////AQAAAAAAAAAAAAAAAAD//wMAAAAAAPD/DzgAAAAAAAD4////AwAAAAAAAAAAAAAAAID//wEAAAAAAPD/AwAAAAAAAAD4////AwAAAAAAAAAAAAAAAID//wEAAAAAAPD/AwAAAAAAAAD4////BwAAAAAAAAAAAAAAAID//wEAAAAAAOD/AwAAAAAAAAD4////BwAAAAAAAAAAAAAAAID//wAAAAAAAOD/AQAAAAAAAADw////BwAAAAAAAAAAAAAAAID//wAAAAAAAMD/AAAAAAAAAADw////AwAAAAAAAAAAAAAAAID/fwAAAAAAAIB/AAAAAAAAAADgf/z/AwAAAAAAAAAAAAAAAID/PwAAAAAAAIA/AAAAAAAAAADgB/D/AQAAAAAAAAAAAAAAAMD/HQAAAAAAAIABAAAAAAAAAADwAND/AQAAAAAAAAAAAAAAAMD/AwAAAAAAAAAAAAAAAAAAAAAAAID/AAAIAAAAAAAAAAAAAMD/BwAAAAAAAAAAAAAAAAAAAAAAAAD/AAAQAAAAAAAAAAAAAOD/AwAAAAAAAAAAAAAAAAAAAAAAAAA+AABwAAAAAAAAAAAAAOA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAOA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAOAPAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAGAAAAAAAAAAAAAMAPAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAADAAAAAAAAAAAAAPAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMABAAAAAAAAAAAAAPADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOABAAAAAAAAAAAAAPAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPADAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAPABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPCBAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAA+AABAAJ8//j8PAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAPD/fwD///////8/AAAAAAAAAAAAAAAAAIA+AAAAAAAAAAAAPP///8D/////////HwAAAAAAAAAAAAAAAIA9AAAAAAAA8Pz/////P/j//////////wMAAAAAAAAAAMAAAPB9AAAAAID/////////P/7///////////8BAAAAAAAAAOABAwB/AAAAAPD///////////////////////8AAAAAAFACPoD///9/AAAAAPD//////////////////////x8AAAAA+P////////8HAAAAAP///////////////////////wcAAAAA/v///////wMAAAAA/v///////////////////////wcAAAD8/////////w8AAA7w/////////////////////////w8AAMAB/////////wMAgB84/////////////////////////wEAAAAA/P///////3/w4AcA/////////////////////////wAAAADg//////////8/gM///////////////////////////wMAAADg/////////////f///////////////////////////z8A7wMA/v////////////////////////////////////////8/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA');
  const cities=[['.lahore','Asia/Karachi',74.36,31.52],['.sydney','Australia/Sydney',151.21,-33.87]].map(([selector,timeZone,lon,lat])=>({
    clock:q(selector+' time'),format:new Intl.DateTimeFormat('en-GB',{timeZone,hour:'2-digit',minute:'2-digit'}),lon,lat
  }));
  const bits=[],dots=[];
  for(let row=0;row<144;row++){
    const lat=90-(row+.5)*1.25,cos=Math.cos(lat*rad),sin=Math.sin(lat*rad);
    const samples=Math.max(1,Math.round(288*cos));
    for(let i=0;i<samples;i++){
      const lon=(i+.5*(row%2))/samples*360-180;
      const k=row*288+Math.floor((lon+180)/1.25);
      const solid=!!(land.charCodeAt(k>>3)&(1<<(k&7)));
      const v={x:cos*Math.sin(lon*rad),y:sin,z:cos*Math.cos(lon*rad),solid,phase:((k*7919)%997)/997};
      if(solid)dots.push(v);
      if(row%2===0&&i%2===0)bits.push(v);
    }
  }
  let fraction=0,last=-1,minute=-1,t=0;
  const lat0=8*rad,s=Math.sin(lat0),co=Math.cos(lat0);
  function circle(x,y,r){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
  function line(x,y,X,Y){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
  const gold='#958335',deep='#554d29';
  return function paint(dt,force=false){
    const goal=world.getAttribute('aria-pressed')==='true'?1:0;
    if(goal&&minute!==Math.floor(Date.now()/60000)){
      const now=new Date();minute=Math.floor(now.getTime()/60000);
      for(const city of cities)city.clock.textContent=city.format.format(now);
      world.setAttribute('aria-label','Local time in Lahore '+cities[0].clock.textContent+', Sydney '+cities[1].clock.textContent+'. Hide route');
    }else if(!goal&&minute!==-1){
      minute=-1;world.setAttribute('aria-label','Reveal the route and local times in Lahore and Sydney');
    }
    if(!force&&goal===fraction&&(!options.motion||seconds-last<.045))return;
    t=seconds;last=t;
    fraction=options.motion?fraction+(goal-fraction)*(1-Math.exp(-dt*8)):goal;
    if(Math.abs(goal-fraction)<.003)fraction=goal;
    const f=fraction,lon0=(108+Math.sin(t*.24)*13*(1-f))*rad,a=Math.cos(lon0),b=Math.sin(lon0);
    function project(lon,lat){
      const u=lon*rad-lon0,v=lat*rad,cz=Math.cos(v)*Math.cos(u);
      return [R*Math.cos(v)*Math.sin(u),R*(s*cz-co*Math.sin(v)),co*cz+s*Math.sin(v)];
    }
    c.setTransform(2,0,0,2,460,370);c.clearRect(-230,-185,460,370);
    c.lineCap='round';
    function orbit(front){
      c.save();c.rotate(-.39);
      c.strokeStyle=gold;c.globalAlpha=(front?.66:.38)*(1-f);c.lineWidth=1.35;
      c.beginPath();c.ellipse(0,0,222,52,0,front?0:Math.PI,front?Math.PI:Math.PI*2);c.stroke();
      const angle=(t*.35+.52)%(Math.PI*2);
      if((angle<Math.PI)===front){
        c.fillStyle=gold;c.globalAlpha=1-f;circle(222*Math.cos(angle),52*Math.sin(angle),4.2);
        c.globalAlpha=.14*(1-f);circle(222*Math.cos(angle),52*Math.sin(angle),9);
      }
      c.restore();
    }
    orbit(false);
    const wash=c.createRadialGradient(-55,-68,12,-20,-24,196);
    wash.addColorStop(0,'#fff');wash.addColorStop(.58,'#fffef9');wash.addColorStop(1,'#f3edcf');
    c.fillStyle=wash;circle(0,0,R);c.lineWidth=1;c.globalAlpha=.5;c.strokeStyle=options.accent;c.stroke();
    c.save();c.clip();
    c.lineWidth=.85;c.globalAlpha=.18+.09*f;c.strokeStyle=gold;
    function curve(points){
      let started=false;c.beginPath();
      for(const [x,y,z] of points){if(z<0){started=false;continue}if(started)c.lineTo(x,y);else c.moveTo(x,y);started=true}
      c.stroke();
    }
    for(let i=-75;i<=75;i+=15)curve(Array.from({length:121},(_,j)=>project(j*3-180,i)));
    for(let i=-180;i<180;i+=20)curve(Array.from({length:61},(_,j)=>project(i,j*3-90)));
    if(f>.005){
      c.fillStyle=gold;
      for(const p of dots){
        const zz=p.z*a+p.x*b,z=co*zz+s*p.y;
        if(z<=0)continue;
        c.globalAlpha=f*(.46+.27*z+.16*p.phase);
        const d=2.85*(.55+.45*z);
        c.fillRect(R*(p.x*a-p.z*b)-d/2,R*(s*zz-co*p.y)-d/2,d,d);
      }
    }
    c.font='600 7.7px Menlo,monospace';c.textAlign='center';c.textBaseline='middle';
    for(const p of bits){
      const zz=p.z*a+p.x*b,z=co*zz+s*p.y;
      if(z<=0)continue;
      const x=R*(p.x*a-p.z*b),y=R*(s*zz-co*p.y);
      if(p.solid){
        if(f===1)continue;
        c.fillStyle=p.phase<.32?gold:deep;c.globalAlpha=(1-f)*(.45+.47*z)*(.77+.23*p.phase);
        c.fillText((Math.floor(t*(.1+p.phase*.21)+p.phase*43)&1)?'1':'0',x,y);
      }else{
        c.fillStyle=gold;c.globalAlpha=.13+.13*z;circle(x,y,.89);
      }
    }
    c.restore();orbit(true);
    if(f>0){
      const [[x1,y1],[x2,y2]]=cities.map(v=>project(v.lon,v.lat));
      c.save();c.globalAlpha=f;c.lineWidth=5.8;c.strokeStyle='white';
      c.beginPath();c.moveTo(x1,y1);c.quadraticCurveTo(55,-99,x2,y2);c.stroke();
      c.lineWidth=2.15;c.strokeStyle=deep;c.setLineDash([2,6]);c.stroke();c.setLineDash([]);
      const u=options.motion?(t*.24)%1:.52,v=1-u;
      c.fillStyle=deep;circle(v*v*x1+2*u*v*55+u*u*x2,v*v*y1-198*u*v+u*u*y2,4.1);
      for(const [x,y,d] of [[x1,y1,-1],[x2,y2,1]]){
        c.lineWidth=1.2;c.strokeStyle=deep;
        c.beginPath();c.moveTo(x,y);c.lineTo(138*d,(d<0?-95:107));c.lineTo(220*d,(d<0?-95:107));c.stroke();
        c.fillStyle='white';circle(x,y,7);c.fillStyle=deep;circle(x,y,4.3);
        c.globalAlpha=.4*f;c.lineWidth=1.4;c.beginPath();c.arc(x,y,11+2*Math.sin(t*3),0,Math.PI*2);c.stroke();c.globalAlpha=f;
      }
      c.restore();
    }
    c.globalAlpha=1;
  }
})();
space.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){const box=space.getBoundingClientRect();mouse={x:e.clientX-box.left,y:e.clientY-box.top}}});
space.addEventListener('pointerleave',()=>mouse=null);
const sections=all('section'),navlinks=all('nav a[href^="#"]');
function updateScroll(){
updateJourney();
let active=sections[0];
for(const section of sections){
const y=section.offsetTop-space.scrollTop;
section.classList.toggle('in',y<h*.91&&y+section.offsetHeight>0);
if(y<h*.5)active=section
}
navlinks.forEach(a=>{if(a.hash==='#'+active.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
q('.progress').style.transform='scaleX('+space.scrollTop/Math.max(1,space.scrollHeight-h)+')'
}
space.addEventListener('scroll',updateScroll,{passive:true});
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
nav.addEventListener('click',e=>{
  if(!e.target.closest('a'))return;
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
});
for(const link of all('a[href^="#"]'))link.addEventListener('click',e=>{
e.preventDefault();const panel=root.querySelector(link.hash);
if(link.classList.contains('inline-work'))track.scrollTo({left:0,behavior:'instant'});
glideTo(panel)
});
function render(){
root.style.setProperty('--gold',options.accent);root.style.setProperty('--light-gold',options.light);
space.classList.toggle('paused',!options.motion);if(!options.motion)settleWords();
pause.setAttribute('aria-label',options.motion?'Pause motion':'Play motion');
pause.querySelector('path').setAttribute('d',options.motion?'M5 3h3v14H5zm7 0h3v14h-3z':'M5 3l12 7-12 7Z');
resize();prepare();if(quill)drawQuill();paintBrain();drawWorld(0,true)
}
pause.addEventListener('click',()=>{options.motion=!options.motion;render()});
img.addEventListener('load',prepare);
const journey=q('#sh-journey'),route=q('.route .flight'),routeDot=q('.journey-dot');
const routeLength=route.getTotalLength();
function moveRouteDot(){
  const u=(seconds*.16+.73)%1;
  const p=route.getPointAtLength(routeLength*u);
  routeDot.setAttribute('transform','translate('+p.x+' '+p.y+')');
  routeDot.style.opacity=String(Math.min(1,u*17,(1-u)*17));
}
moveRouteDot();
for(const entry of all('.milestones button.entry')){
  entry.addEventListener('click',()=>{
    const open=entry.getAttribute('aria-expanded')!=='true';
    entry.setAttribute('aria-expanded',String(open));
    entry.closest('li').classList.toggle('is-open',open);
    root.querySelector('#'+entry.getAttribute('aria-controls')).setAttribute('aria-hidden',String(!open));
  });
}
new ResizeObserver(updateScroll).observe(journey);
const bar=q('header'),home=q('#sh-home'),stops=all('.stop'),socials=q('.socials');
const contactIcons=socials.cloneNode(true);
q('.contact-icons').replaceWith(contactIcons);
for(const detail of all('.contact details')){
  detail.addEventListener('toggle',()=>{
    if(detail.open){
      const bottom=detail.getBoundingClientRect().bottom-space.getBoundingClientRect().bottom;
      if(bottom>0)space.scrollBy({top:bottom+20,behavior:options.motion?'smooth':'instant'});
    }
    updateScroll();
  });
}
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
function updateJourney(){
  const progress=clamp(space.scrollTop/Math.max(1,journey.offsetTop-bar.offsetHeight));
  const socialOpacity=options.motion?1-smooth((progress-.12)/.52):Number(progress<.5);
  socials.style.setProperty('--social-opacity',socialOpacity);
  socials.inert=socialOpacity<.1;
  home.style.setProperty('--home-opacity',1-smooth((progress-.08)/.79)*.86);
  home.style.setProperty('--cue-opacity',1-smooth(progress/.28));
  const view=space.getBoundingClientRect();
  const positions=stops.map(el=>el.getBoundingClientRect().top-view.top);
  stops.forEach((el,i)=>el.classList.toggle('arrived',positions[i]<h+18&&positions[i]>-journey.offsetHeight));
  if(!options.motion)network();
}
let moveId=0;function cancelMove(){cancelAnimationFrame(moveId);
}
function glideTo(panel){
  cancelMove();
  const y=space.scrollTop,end=panel.offsetTop-bar.offsetHeight,dist=end-y;
  if(!options.motion||Math.abs(dist)<3){space.scrollTo({top:end,behavior:'instant'});return}
  const duration=850+Math.min(560,Math.abs(dist)*.65);
  const start=performance.now();
  function run(now){
    const progress=clamp((now-start)/duration);
    const ease=progress*progress*progress*(10+progress*(-15+6*progress));
    space.scrollTo({top:y+dist*ease,behavior:'instant'});
    if(progress<1)moveId=requestAnimationFrame(run)
  }
  moveId=requestAnimationFrame(run);
}
for(const event of ['wheel','pointerdown','keydown','touchstart'])space.addEventListener(event,cancelMove,{passive:true,capture:true});
function landmark(selector,outline,originX,originY,sourceWidth,fadeAt,fadeEnd){
  const button=q(selector),source=button.querySelector('img'),view=button.querySelector('canvas');
  bindReveal(button);
  const W=view.width,H=view.height,scale=W/sourceWidth;
  const layer=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
  const original=layer(),shaded=layer(),bits=layer(),out=view.getContext('2d');
  const paint=original.getContext('2d'),letters=bits.getContext('2d');
  let amount=0,last=-1,loaded=false,cells=[],color='';
  function build(){
    paint.save();
    paint.setTransform(scale,0,0,scale,-originX*scale,-originY*scale);
    paint.clip(new Path2D(outline),'evenodd');
    paint.drawImage(source,0,0);
    paint.restore();
    paint.globalCompositeOperation='destination-in';
    const foot=paint.createLinearGradient(0,(fadeAt-originY)*scale,0,(fadeEnd-originY)*scale);
    foot.addColorStop(0,'#000');foot.addColorStop(1,'#0000');
    const edges=paint.createLinearGradient(0,0,W,0);
    edges.addColorStop(0,'#0000');edges.addColorStop(.16,'#000');edges.addColorStop(.84,'#000');edges.addColorStop(1,'#0000');
    for(const grad of [foot,edges]){paint.fillStyle=grad;paint.fillRect(0,0,W,H)}
    const pixels=paint.getImageData(0,0,W,H),p=pixels.data;
    const luminance=i=>(.30*p[i]+.59*p[i+1]+.11*p[i+2])/255;
    const step=selector==='.minar'?12:14;
    for(let y=step*.68;y<H;y+=step*1.36)for(let x=step/2;x<W;x+=step){
      const i=(Math.floor(y)*W+Math.floor(x))*4;
      if(p[i+3]<10)continue;
      const L=luminance(i);
      cells.push({x,y,L,a:p[i+3]/255,phase:((x*17+y*13.38)%31)});
    }
    for(let i=0;i<p.length;i+=4){
      if(!p[i+3])continue;
      const L=luminance(i);
      p[i]=29+L*189;p[i+1]=27+L*177;p[i+2]=18+L*148;p[i+3]*=.77-.30*L;
    }
    shaded.getContext('2d').putImageData(pixels,0,0);
    letters.font='bold '+(step*1.47)+'px Menlo,Consolas,monospace';
    letters.textAlign='center';letters.textBaseline='middle';
    loaded=true;draw(0);
  }
  function draw(dt){
    if(!loaded)return;
    const goal=button.getAttribute('aria-pressed')==='true'?1:0,old=amount;
    amount=options.motion?amount+(goal-amount)*(1-Math.exp(-dt*7)):goal;
    if(Math.abs(goal-amount)<.003)amount=goal;
    const refresh=last<0||color!==options.accent||(options.motion&&amount<1&&seconds-last>.115&&journey.classList.contains('in'));
    if(refresh){
      last=seconds;color=options.accent;
      letters.clearRect(0,0,W,H);
      const sweep=((seconds*.135)%1)*1.65-.24;
      for(const cell of cells){
        const {x,y,L,a,phase}=cell,wave=clamp(1-Math.abs(sweep-y/H-.21*x/W)/.095);
        letters.fillStyle=wave>.43?options.accent:L<.42?'#252116':L<.7?'#514525':'#9c8534';
        letters.globalAlpha=a*(.97-L*.22);
        letters.fillText((Math.floor(phase+seconds*.36+wave*2)&1)?'1':'0',x,y);
      }
    }
    if(!refresh&&old===amount)return;
    out.clearRect(0,0,W,H);out.globalAlpha=1-amount;
    out.drawImage(shaded,0,0);out.drawImage(bits,0,0);
    if(amount>0){out.globalAlpha=amount;out.drawImage(original,0,0)}
    out.globalAlpha=1;
  }
  if(source.naturalWidth)build();else source.addEventListener('load',build,{once:true});
  return draw;
}
const landmarks=[
  landmark('.minar','M265 186L268 195Q275 196 278 215L279 244Q294 250 286 270L286 294Q305 301 299 323L290 336Q298 525 324 614Q364 602 375 625Q407 616 387 641C326 648 352 720 404 740L500 742V828H0V740L130 739C179 721 215 650 149 640Q133 615 165 623Q180 601 212 610Q236 525 244 337L234 322Q229 301 247 294L247 268Q237 250 253 244L254 211Q256 196 264 195ZM201 738L217 700Q240 690 230 711L224 726L207 738ZM308 700Q316 698 321 710L335 737L325 737Z',18,165,490,746,804),
  landmark('.opera','M159 346L222 345 222 325 233 325 233 310 244 310 244 295 237 289 245 281 269 277Q273 237 289 217Q301 212 324 213Q331 191 343 177Q359 176 372 180Q376 146 386 122Q468 127 508 212Q515 184 526 166Q547 171 565 192Q603 178 641 185L637 228Q681 216 716 216L698 282 721 297 710 302 711 313 771 338 801 343V414H159Z',157,64,644,344,403)
];
const quotes=q('.quotes'),original=q('.original blockquote'),revised=q('.revised blockquote');
const drafts=[
  [original.textContent,revised.textContent],
  ['“Please do not hesitate to reach out if you require any further assistance.”','“Let me know if you need a hand.”'],
  ['“The model performed well on weekdays. The model performed poorly on weekends.”','“The model did well during the week but struggled on weekends.”'],
  ['“Due to the fact that it was raining, we made the decision to stay indoors.”','“It was raining, so we stayed in.”']
];
const another=q('.another');
let draftIndex=0;

// Artwork, demo and stack share a single footprint. An explicit selection
// takes priority over incidental mouse movement across the artwork.
function bindProjectVisual(panel){
  const visual=panel.querySelector('.project-visual');
  const art=visual?.querySelector('button');
  const demo=visual?.querySelector('.pair, .brain-stats');
  const stack=visual?.querySelector('.tech-stack');
  const toggle=panel.querySelector('.stack-toggle');
  const preview=panel.querySelector('.switch, .see-results');
  // A project can be navigated even if it has no interactive preview.
  if(!art||!demo||!stack||!toggle||!preview)return null;
  let pinned='art';

  function show(view){
    const showingDemo=view==='demo',showingStack=view==='stack';
    if(demo.contains(document.activeElement)&&!showingDemo)preview.focus({preventScroll:true});
    visual.dataset.view=view;
    for(const [region,visible] of [[demo,showingDemo],[stack,showingStack]]){
      region.inert=!visible;
      region.setAttribute('aria-hidden',String(!visible));
    }
    art.inert=view!=='art';
    art.setAttribute('aria-expanded',String(showingDemo));
    preview.setAttribute('aria-expanded',String(showingDemo));
    toggle.setAttribute('aria-expanded',String(showingStack));
    toggle.querySelector('span').textContent=pinned==='stack'?'Hide Stack':'View Stack';
  }
  function select(view){
    pinned=view;
    show(view);
  }
  function reset(){
    if(pinned!=='art'||visual.dataset.view!=='art')select('art');
  }
  visual.addEventListener('pointerenter',e=>{
    if(e.pointerType==='mouse'&&pinned==='art'&&!panel.inert)show('demo');
  });
  visual.addEventListener('pointerleave',e=>{
    if(e.pointerType==='mouse'&&pinned!=='stack')reset();
  });
  toggle.addEventListener('pointerenter',e=>{
    if(e.pointerType==='mouse'&&!panel.inert)show('stack');
  });
  toggle.addEventListener('pointerleave',e=>{
    if(e.pointerType==='mouse')show(pinned);
  });
  toggle.addEventListener('click',()=>select(pinned==='stack'?'art':'stack'));
  preview.addEventListener('click',()=>select(pinned==='demo'?'art':'demo'));
  art.addEventListener('click',()=>{
    select('demo');
    if(demo.contains(another))another.focus({preventScroll:true});
    else preview.focus({preventScroll:true});
  });
  visual.addEventListener('click',e=>{
    if(!e.target.closest('button, .tech-stack'))reset();
  });
  panel.addEventListener('keydown',e=>{if(e.key==='Escape')reset()});
  panel.addEventListener('focusout',e=>{
    if(e.relatedTarget&&!panel.contains(e.relatedTarget))reset();
  });
  root.addEventListener('pointerdown',e=>{
    if(!visual.contains(e.target)&&!toggle.contains(e.target)&&!preview.contains(e.target))reset();
  });
  show('art');
  return {reset,visual};
}
const projectViews=panels.map(bindProjectVisual);
function updateExample(){
  const draft=drafts[draftIndex];
  original.textContent=draft[0];revised.textContent=draft[1];
}
another.addEventListener('click',()=>{
  draftIndex=(draftIndex+1)%drafts.length;
  updateExample();
  if(options.motion)quotes.animate([{opacity:.15,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:330,easing:'ease-out'});
});
updateExample();
const featherSource=q('.feather img'),plume=document.createElement('canvas'),plumeInk=plume.getContext('2d'),quillCells=[];
plume.width=quill.width;plume.height=quill.height;
function buildQuill(){
  const W=plume.width,H=plume.height;
  plumeInk.clearRect(0,0,W,H);
  const width=816,height=width*featherSource.naturalHeight/featherSource.naturalWidth;
  plumeInk.drawImage(featherSource,(W-width)/2,(H-height)/2,width,height);
  const photo=plumeInk.getImageData(0,0,W,H),d=photo.data;
  for(let i=0;i<d.length;i+=4){
    const lum=(d[i]*.34+d[i+1]*.52+d[i+2]*.14)/255;
    const a=clamp((.985-lum)*1.14);
    d[i]=158-98*a;d[i+1]=132-84*a;d[i+2]=56-31*a;
    d[i+3]=Math.round(d[i+3]*Math.pow(a,.84)*.89);
  }
  plumeInk.putImageData(photo,0,0);
  let n=791;
  const rand=()=>((n=n*16807%2147483647)/2147483647);
  quillCells.length=0;
  for(let y=20;y<H-20;y+=15)for(let x=42;x<W-42;x+=10){
    let strength=0;
    for(let yy=-5;yy<=5;yy+=2)for(let xx=-4;xx<=4;xx+=2)strength+=d[4*((y+yy)*W+x+xx)+3];
    strength/=30*255;
    const fringe=strength<.05;
    if(fringe&&(rand()>.045||Math.abs(.81*x+y-760)>194||x<185||y>568))continue;
    if(!fringe&&rand()>Math.min(.94,.32+strength))continue;
    quillCells.push({x,y,fringe,alpha:fringe?.17+rand()*.31:Math.min(.83,.23+strength*.82),phase:rand()*90});
  }
  drawQuill();
}
function drawQuill(){
  lastQuill=seconds;
  const c=quill.getContext('2d');
  c.setTransform(1,0,0,1,0,0);
  c.clearRect(0,0,960,752);c.drawImage(plume,0,0);
  c.textAlign='center';c.textBaseline='middle';c.font='bold 14px Menlo,monospace';
  const sweep=(seconds*.16%1)*1150-150;
  for(const cell of quillCells){
    const {x,y,fringe,alpha,phase}=cell;
    const shine=clamp(1-Math.abs(x-y*.26-sweep)/62);
    c.fillStyle=fringe?options.accent:shine>.25||phase>58?options.light:phase>26?'#504321':'#b69a42';
    c.globalAlpha=alpha;
    c.fillText((Math.floor(phase+seconds*(fringe?1.05:.49)+shine*2)&1)?'1':'0',x,y+(fringe?Math.sin(phase+seconds)*9:0));
  }
  c.globalAlpha=1;
}
if(featherSource.naturalWidth)buildQuill();else featherSource.addEventListener('load',buildQuill,{once:true});
const brainCtx=q('.brain-art canvas').getContext('2d');
let lastBrain=-1;
const brainPhoto=q('.brain-art img'),field=document.createElement('canvas'),grain=[];
field.width=528;field.height=400;
function buildBrain(){
  const sampler=field.getContext('2d',{willReadFrequently:true});
  sampler.imageSmoothingQuality='high';
  sampler.clearRect(0,0,528,400);
  sampler.drawImage(brainPhoto,45,48,438,304);
  const map=sampler.getImageData(0,0,528,400),d=map.data;
  // Use the photo only to sample light and shadow. Feather the perimeter
  // and let the digits define the silhouette without tracing any paths.
  const mask=new Float32Array(528*400),tone=new Float32Array(mask.length);
  for(let y=48;y<352;y++)for(let x=45;x<483;x++){
    const i=y*528+x,k=i*4,r=d[k],g=d[k+1],b=d[k+2];
    const falloff=smooth((483-x)/18)*smooth((352-y)/14)*smooth((x-45)/14);
    mask[i]=smooth((g+b-r*.75+3)/46)*falloff;
    const exposure=.55+.48*smooth((x-32)/390);
    const lum=(.20*r+.50*g+.30*b)/(255*exposure);
    tone[i]=clamp((1.06-lum)*1.47+.075);
  }
  for(let y=0;y<400;y++)for(let x=0;x<528;x++){
    const i=y*528+x,k=i*4;
    d[k]=94;d[k+1]=78;d[k+2]=29;
    d[k+3]=Math.round(255*mask[i]*tone[i]*tone[i]*.30);
  }
  sampler.putImageData(map,0,0);
  grain.length=0;
  let state=138;
  const rnd=()=>{state=state*16807%2147483647;return state/2147483647};
  for(let y=8;y<396;y+=7.8)for(let x=6;x<525;x+=5.25){
    const cx=Math.round(x),cy=Math.round(y);
    let a=0,t=0;
    for(let v=-3;v<=3;v++)for(let u=-2;u<=2;u++){
      const i=(cy+v)*528+cx+u;
      a+=mask[i];t+=mask[i]*tone[i];
    }
    const value=t/Math.max(a,.01),coverage=a/35;
    if(coverage>.085){
      const softness=(1-coverage)*.7+(1-value)*.14;
      if(rnd()<softness*.34)continue;
      grain.push({x:x+(rnd()-.5)*softness*7,y:y+(rnd()-.5)*softness*9,phase:rnd()*100,
        shade:clamp(value+(rnd()-.5)*.19),alpha:Math.sqrt(coverage)*(.37+.63*Math.sqrt(value))});
    }else if(rnd()<.071&&Math.hypot((x-266)/257,(y-200)/192)<1){
      grain.push({x:x+(rnd()-.5)*8,y,phase:rnd()*100,fringe:true,alpha:.24+.5*rnd()});
    }
  }
  paintBrain();
}
function paintBrain(){
  lastBrain=seconds;
  const c=brainCtx;
  c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,528,400);
  if(!grain.length)return;
  c.drawImage(field,0,0);
  c.font='bold 8.35px Menlo,Consolas,monospace';c.textBaseline='middle';c.textAlign='center';
  const sweep=(seconds*.125%1)*750-70;
  for(const bit of grain){
    const {x,y,phase,fringe,shade,alpha}=bit;
    const wave=clamp(1-Math.abs(sweep-x-.29*y)/34);
    c.fillStyle=wave>.45?options.accent:fringe?(phase>30?options.accent:'#95813a'):shade>.66?'#272419':shade>.43?'#574b28':shade>.22?'#988030':options.accent;
    c.globalAlpha=clamp(alpha*(.95+.05*Math.sin(phase+seconds*1.8))+wave*.08);
    c.fillText((Math.floor(phase+seconds*(fringe?1.28:.36)+wave*1.5)&1)?'1':'0',x,y+(fringe?Math.sin(phase+seconds*.76)*6:0));
  }
  c.globalAlpha=1;
}
if(brainPhoto.naturalWidth)buildBrain();else brainPhoto.addEventListener('load',buildBrain,{once:true});
q('.project-controls').hidden=panels.length<2;
function selectProject(index){
  if(index===selected||!panels[index])return;
  const previous=selected;
  selected=index;
  projectViews[previous]?.reset();
  if(panels[previous].contains(document.activeElement))nextProject.focus({preventScroll:true});
  panels.forEach((panel,i)=>panel.inert=i!==index);
  projectStatus.textContent=`Project ${index+1} of ${panels.length}, ${panels[index].getAttribute('aria-label')}`;
}
function stepProject(direction){
  if(panels.length<2)return;
  const index=(selected+direction+panels.length)%panels.length;
  // Avoid scrolling past unrelated projects when wrapping from one end to the other.
  const behavior=options.motion&&Math.abs(index-selected)===1?'smooth':'instant';
  track.scrollTo({left:index*track.clientWidth,behavior});
}
previousProject.addEventListener('click',()=>stepProject(-1));
nextProject.addEventListener('click',()=>stepProject(1));
track.addEventListener('scroll',()=>{
  if(track.clientWidth)selectProject(Math.round(track.scrollLeft/track.clientWidth));
},{passive:true});
root.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!q('a[href="#sh-work"][aria-current]'))return;
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  e.preventDefault();
  stepProject(e.key==='ArrowRight'?1:-1);
});
new ResizeObserver(()=>track.scrollTo({left:track.clientWidth*selected,behavior:'instant'})).observe(track);
render();new ResizeObserver(resize).observe(space);requestAnimationFrame(frame);
})();
