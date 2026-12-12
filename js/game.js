// game.js: game state, level generation, release, death, start/ad flow
let state='menu',anchors,mines,p,camY,score,t,trail,parts,n,shake;
function reset(){
  anchors=[{x:W/2,y:H*.7,i:0}];mines=[];items=[];gems=0;shield=0;paused=false;n=1;score=0;t=0;trail=[];parts=[];shake=0;camY=0;
  p={x:W/2+55,y:H*.7,a:0,dir:1,rad:55,anc:anchors[0],mode:'orbit',vx:0,vy:0,cool:0,last:0};
  gen();
}
function gen(){
  let top=anchors[anchors.length-1];
  while(top.y>camY-H*.4-200){
    const y=top.y-R(130,190),x=R(70,Math.max(80,W-70));
    const a={x,y,i:n++,bx:x,mv:n>8&&Math.random()<Math.min(.5,(n-8)*.03),amp:R(30,70),ph:R(0,6.28)};anchors.push(a);
    if(a.i>3&&Math.random()<Math.min(.75,.15+a.i*.02))
      mines.push({bx:R(60,W-60),y:(y+top.y)/2,amp:R(40,100),ph:R(0,6.28),sp:R(.8,1.7),r:12,x:0});
    {const r=Math.random(),ix=Math.min(W-30,Math.max(30,(a.x+top.x)/2+R(-50,50))),iy=(a.y+top.y)/2+R(-20,20);
      if(r<.55)items.push({x:ix,y:iy,k:'g'});else if(r<.63&&a.i>4)items.push({x:ix,y:iy,k:'s'});}
    top=a;
  }
}
function release(){
  if(p.mode!=='orbit')return;
  p.vx=-Math.sin(p.a)*p.dir*430;p.vy=Math.cos(p.a)*p.dir*430;
  p.mode='fly';p.cool=.25;p.last=p.anc.i;beep(420,.08,'triangle');
}
function die(){
  state='over';shake=.4;beep(120,.4,'sawtooth');
  for(let i=0;i<30;i++)parts.push({x:p.x,y:p.y,vx:R(-200,200),vy:R(-200,200),l:1});
  total+=gems;saveShop();newBest=false;
  if(score>best){best=score;newBest=true;try{localStorage.setItem('oh_best',best)}catch(e){}}
  try{CrazyGames.SDK.game.gameplayStop();if(newBest)CrazyGames.SDK.game.happytime()}catch(e){}
}
function go(){reset();state='play';try{CrazyGames.SDK.game.gameplayStart()}catch(e){}}
function start(){runs++;if(runs>1&&runs%2===0){try{CrazyGames.SDK.ad.requestAd('midgame',{adStarted:()=>{wm=muted;muted=true},adFinished:()=>{muted=wm;go()},adError:e=>{console.log('ad error',e);muted=wm;go()}});return}catch(e){console.log('ad request failed',e)}}go()}
