// core.js: canvas setup, helpers, saved data (localStorage), skins, sound
const cv=document.getElementById('c'),g=cv.getContext('2d');
let W,H,D;
function rs(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;g.setTransform(D,0,0,D,0,0)}
addEventListener('resize',rs);rs();
const R=(a,b)=>a+Math.random()*(b-a);
let best=0;try{best=+localStorage.getItem('oh_best')||0}catch(e){}
let ac=null,muted=false,total=0,paused=false,items=[],gems=0,shield=0,wm=false,sdkMute=false,mt=0,mi=0,runs=0,newBest=false,owned=[0],sel=0;try{total=+localStorage.getItem('oh_gems')||0}catch(e){}
const SKINS=[{n:'Gold',c:'#ffd84a',p:0},{n:'Mint',c:'#00ffc8',p:15},{n:'Pink',c:'#ff6bd6',p:40},{n:'Ice',c:'#9be7ff',p:80},{n:'Lava',c:'#ff7a2f',p:150}],PENT=[262,294,330,392,440,392,330,294];
try{owned=JSON.parse(localStorage.getItem('oh_own')||'[0]');sel=+localStorage.getItem('oh_sel')||0}catch(e){}
function saveShop(){try{localStorage.setItem('oh_own',JSON.stringify(owned));localStorage.setItem('oh_sel',sel);localStorage.setItem('oh_gems',total)}catch(e){}}
function beep(f,d,tp,vol){if(muted||sdkMute)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),v=ac.createGain();o.type=tp||'sine';o.frequency.value=f;v.gain.value=vol||.08;v.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(v);v.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
