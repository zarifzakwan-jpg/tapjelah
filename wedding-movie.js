const P=document.getElementById('moviePlayer'),cover=document.getElementById('movieCover'),portal=document.getElementById('portal'),transport=document.getElementById('movieTransport'),seek=document.getElementById('movieSeek'),play=document.getElementById('moviePlay'),clock=document.getElementById('movieClock'),motion=document.getElementById('motion');
const $=id=>document.getElementById(id),house=$('houseScene'),cake=$('cakeScene'),prayer=$('prayerScene'),sky=$('skyScene'),couple=house.querySelector('.couple-plane'),back=house.querySelector('.house-back'),shadow=house.querySelector('.house-shadow');
const D=66000,marks=[0,7000,12500,19000,26000,34000,39000,47000,55500,62000,66000];
let t=0,playing=false,started=false,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,last=0,chapter=-1,lastClock=-1;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));const ease=x=>{x=clamp(x);return x*x*(3-2*x)};const mix=(a,b,f)=>a+(b-a)*f;
const range=(m,a,b)=>ease((m-a)/(b-a));const windowFade=(m,a,b,fade=.8)=>range(m,a,a+fade)*(1-range(m,b-fade,b));
function keys(m,frames){if(m<=frames[0][0])return frames[0].slice(1);for(let i=1;i<frames.length;i++){const b=frames[i],a=frames[i-1];if(m<=b[0]){const f=ease((m-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>mix(v,b[j+1],f))}}return frames.at(-1).slice(1)}
function camera(el,values){const [x,y,z]=values;el.style.transform=reduced?'none':`translate3d(${x}%,${y}%,0) scale(${z})`}
function layer(el,alpha){el.style.opacity=String(clamp(alpha))}
function cue(id,opacity,y=0,scale=1){const e=$(id);const a=clamp(opacity);e.style.opacity=String(a);e.style.transform=reduced?'none':`translate3d(0,${y}px,0) scale(${scale})`;const visible=a>.35;if(e.getAttribute('aria-hidden')!==String(!visible))e.setAttribute('aria-hidden',String(!visible));e.inert=!visible}
function smoothCue(id,m,a,b,delay=.6){const alpha=windowFade(m,a,b,delay);cue(id,alpha,18*(1-alpha),.98+.02*alpha)}
const petals=[...Array(26)].map((_,i)=>{const e=document.createElement('i');e.style.setProperty('--s',8+i%6*3+'px');e.style.left=(i*37%101)+'%';e.style.top='-5%';document.querySelector('.ambient-petals').append(e);return e});
const wings=[...document.querySelectorAll('.butterfly')];
function floating(m){const h=P.clientHeight,w=P.clientWidth;petals.forEach((e,i)=>{const f=(m*.095+i*.147)%1;const x=Math.sin(f*6.28+i)*28;const y=f*(h+60);const rot=f*340+i*41;e.style.opacity=String(Math.sin(f*Math.PI)*(.4+(i%4)*.12));e.style.transform=`translate3d(${x}px,${y}px,0) rotate(${rot}deg)`});wings.forEach((e,i)=>{let f=clamp((m-(.8+i*.42))/5.1);const x=(-.22+f*1.45)*w+(i%2?1:-1)*Math.sin(f*10)*50;const y=(.19+i*.13+Math.sin(f*6.8+i)*.13)*h;const sc=.7+Math.sin(f*Math.PI)*2.6;e.style.opacity=String(m>0&&m<7?Math.sin(f*Math.PI)*.95:0);e.style.transform=`translate3d(${x}px,${y}px,0) rotate(${12+Math.sin(f*5+i)*22}deg) scale(${sc})`})}
function paint(){
 const m=t/1000,alpha=started?1:0;
 const chapterNow=marks.findIndex((v,i)=>t<v&&i>0)-1;const c=chapterNow<0?9:chapterNow;
 if(chapter!==c){chapter=c;P.dataset.chapter=started?String(c):'cover'}
 cover.style.opacity=started?String(1-range(m,0,.6)):'1';cover.inert=started;cover.style.visibility=started&&m>.7?'hidden':'visible';
 const p=started?range(m,.4,6.5):0;portal.style.opacity=String(started?1-range(m,4,6.8):1);portal.style.transform=reduced?'none':`scale(${1+p*4.2}) translate3d(0,${p*2}%,0)`;
 // One continuously timed camera path: the foreground and architecture move at different depths.
 const houseCam=keys(m,[[0,0,0,1],[3,0,-1,1.02],[7,0,-1,1.15],[11.5,0,-2,1.21],[13.7,-13,1,1.78],[18,-14,1,1.83],[20.5,14,0,1.8],[24.7,15,-1,1.86],[26,0,-1,1.24],[34,0,0,1.29],[38,0,-1,1.36],[39,-15,0,1.6],[46,-14,-5,1.64],[47,12,0,1.36],[54,0,6,1.10],[56,0,16,1.03],[61,0,0,1.1],[66,0,-2,1.19]]);
 camera(house,houseCam);const [hx,hy,hz]=houseCam;camera(back,[hx*.075,hy*.07,1.015]);camera(couple,[hx*-.13,hy*-.07,1.02]);camera(shadow,[hx*-.13,hy*-.07,1.02]);
 const cakeAlpha=windowFade(m,25.2,35.0,1.5);const prayerAlpha=windowFade(m,46.6,56.2,1.35);const skyAlpha=windowFade(m,54.7,62.5,1.4);
 layer(cake,cakeAlpha);layer(prayer,prayerAlpha);layer(sky,skyAlpha);layer(house,1);
 camera(cake,keys(m,[[25,11,0,1.23],[28,1,-1,1.07],[32,0,-2,1.15],[35,-12,-1,1.25]]));
 camera(prayer,keys(m,[[46.5,-9,1,1.2],[49,0,0,1.03],[53,0,-3,1.1],[56,0,13,1.12]]));
 camera(sky,keys(m,[[54.5,0,16,1.32],[57,0,0,1.03],[61.8,0,-3,1.1],[62.8,0,0,1.12]]));
 house.style.filter=windowFade(m,38.7,47.4,1.25)>.01?`blur(${windowFade(m,38.7,47.4,1.25)*4}px)`:'none';
 smoothCue('introCopy',m,7.2,12.0,.85);smoothCue('groomCopy',m,13.1,18.8,.9);smoothCue('brideCopy',m,20.1,25.3,.9);smoothCue('welcomeCopy',m,27,33.7,1);
 const scrollAlpha=windowFade(m,39.0,47.2,.8);const unfurl=range(m,39.1,40.6);const parch=$('parchment');parch.style.opacity=String(scrollAlpha);parch.style.transform=reduced?'none':`translate3d(0,${(1-scrollAlpha)*-24}px,0) scaleY(${.08+.92*unfurl})`;parch.setAttribute('aria-hidden',String(scrollAlpha<.3));parch.inert=scrollAlpha<.3;
 smoothCue('prayerCopy',m,48.5,54.8,.9);smoothCue('qrCopy',m,56.9,61.6,.75);const finalAlpha=m>=62?range(m,62,63.2):0;cue('finaleCopy',finalAlpha,18*(1-finalAlpha),1);
 if(!reduced)floating(m);seek.value=String(t);const sec=Math.floor(t/1000);if(lastClock!==sec){lastClock=sec;clock.textContent=`${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')} / 1:06`};
 P.dataset.playing=String(playing);
}
function state(){transport.hidden=!started;play.textContent=playing?'Jeda':t>=D?'Ulang':'Main';play.setAttribute('aria-label',playing?'Jeda animasi':t>=D?'Ulang animasi':'Mainkan animasi');P.dataset.playing=String(playing);paint()}
function start(){started=true;t=0;playing=true;last=performance.now();state();play.focus({preventScroll:true})}
$('movieStart').addEventListener('click',start);
play.addEventListener('click',()=>{if(t>=D)t=0;playing=!playing;last=performance.now();state()});
$('movieRestart').addEventListener('click',()=>{t=0;playing=true;last=performance.now();state()});
$('moviePrev').addEventListener('click',()=>{const n=marks.filter(x=>x<t-900).at(-1)??0;t=n;state()});
$('movieNext').addEventListener('click',()=>{t=marks.find(x=>x>t+100)??D;if(t===D)playing=false;state()});
seek.addEventListener('input',()=>{t=Number(seek.value);if(t===D)playing=false;paint()});seek.addEventListener('change',state);
document.querySelectorAll('[data-jump-details]').forEach(e=>e.addEventListener('click',()=>{playing=false;state()}));
motion.addEventListener('click',()=>{reduced=!reduced;document.body.classList.toggle('no-motion',reduced);motion.setAttribute('aria-pressed',String(reduced));motion.querySelector('span').textContent=reduced?'off':'on';paint()});
document.body.classList.toggle('no-motion',reduced);motion.setAttribute('aria-pressed',String(reduced));motion.querySelector('span').textContent=reduced?'off':'on';
document.addEventListener('visibilitychange',()=>{if(document.hidden&&started){playing=false;state()}});
function tickMovie(now){if(playing){t=Math.min(D,t+Math.min(100,Math.max(0,now-last)));if(t>=D){playing=false;state()}else paint()}last=now;requestAnimationFrame(tickMovie)}
state();requestAnimationFrame(tickMovie);
const target=Date.parse('2027-06-20T11:00:00+08:00');function tick(){let t=Math.max(0,Math.floor((target-Date.now())/1000));const nums=[Math.floor(t/86400),Math.floor(t%86400/3600),Math.floor(t%3600/60),t%60];['days','hours','mins','secs'].forEach((id,i)=>document.getElementById(id).textContent=String(nums[i]).padStart(2,'0'))}tick();setInterval(tick,1000);
document.getElementById('calendar').addEventListener('click',()=>{const content=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//TapJeLah//Seri Pelamin Demo//MS','BEGIN:VEVENT','UID:seri-pelamin-demo-20270620@nfc-studio','DTSTAMP:20261223T000000Z','DTSTART:20270620T030000Z','DTEND:20270620T080000Z','SUMMARY:Majlis Perkahwinan Aisyah dan Hakim (CONTOH)','LOCATION:Dewan Seri Melati (lokasi contoh)\, Selangor','DESCRIPTION:Butiran rekaan untuk demonstrasi.','END:VEVENT','END:VCALENDAR'].join('\r\n');const url=URL.createObjectURL(new Blob([content],{type:'text/calendar;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='seri-pelamin-contoh.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
document.getElementById('rsvp').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);document.getElementById('feedback').textContent='Terima kasih, '+f.get('name')+'! Jawapan contoh: '+f.get('attendance')+'. Tiada maklumat dihantar.'});
