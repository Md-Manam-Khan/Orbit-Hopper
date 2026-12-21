let state='menu',anchors,mines,p,camY,score,t,trail,parts,n,shake;
function reset()
{
  anchors=[{x:W/2,y:H*.7,i:0}];mines=[];items=[];gems=0;shield=0;paused=false;n=1;score=0;t=0;trail=[];parts=[];shake=0;camY=0;
  p={x:W/2+55,y:H*.7,a:0,dir:1,rad:55,anc:anchors[0],mode:'orbit',vx:0,vy:0,cool:0,last:0};
  gen();
}
const MAXDX=230,CLEAR=88;
function mineClear(bx,amp,my,near)
{
  for(const an of near){
    const lo=an.mv?an.bx-an.amp:an.x,hi=an.mv?an.bx+an.amp:an.x,ddy=Math.abs(my-an.y);
    if(ddy>=CLEAR)continue;
    const hx=Math.sqrt(CLEAR*CLEAR-ddy*ddy);
    if(hi>=bx-amp-hx&&lo<=bx+amp+hx)return false;
  }
  return true;
}
function gen()
{
  let top=anchors[anchors.length-1];
  const lo=PX+70,hi=Math.max(lo+10,PX+PW-70);
  while(top.y>camY-H*.4-200){
    const y=top.y-R(130,190),px=top.bx!==undefined?top.bx:top.x,x=R(Math.max(lo,px-MAXDX),Math.min(hi,px+MAXDX));
    const a={x,y,i:n++,bx:x,mv:n>8&&Math.random()<Math.min(.5,(n-8)*.03),amp:R(30,70),ph:R(0,6.28)};anchors.push(a);
    if(a.i>3&&Math.random()<Math.min(.75,.15+a.i*.02)){
      const my=(y+top.y)/2;
      for(let k=0;k<24;k++){
        const amp=k<12?R(30,100):R(10,35),bx=R(PX+60,PX+PW-60);
        if(mineClear(bx,amp,my,[a,top])){mines.push({bx,y:my,amp,ph:R(0,6.28),sp:R(.8,1.7),r:12,x:0});break}
      }
    }
    {const r=Math.random(),ix=Math.min(PX+PW-30,Math.max(PX+30,(a.x+top.x)/2+R(-50,50))),iy=(a.y+top.y)/2+R(-20,20);
      if(r<.55)items.push({x:ix,y:iy,k:'g'});else if(r<.63&&a.i>4)items.push({x:ix,y:iy,k:'s'});}
    top=a;
  }
}
function release()
{
  if(p.mode!=='orbit')return;
  p.vx=-Math.sin(p.a)*p.dir*430;p.vy=Math.cos(p.a)*p.dir*430;
  p.mode='fly';p.cool=.25;p.last=p.anc.i;beep(420,.08,'triangle');
}
function die()
{
  state='over';shake=.4;beep(120,.4,'sawtooth');
  for(let i=0;i<30;i++)parts.push({x:p.x,y:p.y,vx:R(-200,200),vy:R(-200,200),l:1});
  total+=gems;saveShop();newBest=false;
  if(score>best){best=score;newBest=true;try{localStorage.setItem('oh_best',best)}catch(e){}}
  try{CrazyGames.SDK.game.gameplayStop();if(newBest)CrazyGames.SDK.game.happytime()}catch(e){}
}
function go()
{reset();state='play';try{CrazyGames.SDK.game.gameplayStart()}catch(e){}}
let lastAd=-1e9,adBusy=false;
function start()
{
  if(adBusy)return;
  runs++;if(runs>1&&performance.now()-lastAd>90000){try{wm=muted;adBusy=true;CrazyGames.SDK.ad.requestAd('midgame',{adStarted:()=>{lastAd=performance.now();muted=true},adFinished:()=>{adBusy=false;muted=wm;go()},adError:e=>{console.log('ad error',e);adBusy=false;muted=wm;go()}});return}catch(e){adBusy=false;console.log('ad request failed',e)}}go()}

// Keep the world inside the play column when the window is resized or rotated.
let lastW=W,lastPW=PW;
addEventListener('resize',()=>{
  const k=PW/lastPW,mx=x=>W/2+(x-lastW/2)*k;
  for(const a of anchors){a.x=mx(a.x);if(a.bx!==undefined){a.bx=mx(a.bx);a.amp*=k}}
  for(const m of mines){m.bx=mx(m.bx);m.x=mx(m.x);m.amp*=k}
  for(const o of [...items,...trail,...parts,p])o.x=mx(o.x);
  lastW=W;lastPW=PW;
});
