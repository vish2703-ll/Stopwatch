let startTime=0, elapsed=0, timer=null, lapCount=0;
const display=document.getElementById('display');
const startPause=document.getElementById('startPause');
const laps=document.getElementById('laps');
function fmt(ms){const m=Math.floor(ms/60000),s=Math.floor(ms%60000/1000),c=Math.floor(ms%1000/10);return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')+'.'+String(c).padStart(2,'0');}
function tick(){display.textContent=fmt(elapsed+Date.now()-startTime);}
startPause.onclick=()=>{if(timer){elapsed+=Date.now()-startTime;clearInterval(timer);timer=null;startPause.textContent='Start';}else{startTime=Date.now();timer=setInterval(tick,10);startPause.textContent='Pause';}};
document.getElementById('lap').onclick=()=>{if(!timer&&elapsed===0)return;const li=document.createElement('li');li.textContent='Lap '+(++lapCount)+' — '+display.textContent;laps.prepend(li);};
document.getElementById('reset').onclick=()=>{clearInterval(timer);timer=null;elapsed=0;lapCount=0;display.textContent='00:00.00';laps.innerHTML='';startPause.textContent='Start';};
