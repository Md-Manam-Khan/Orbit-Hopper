// main.js: game loop and startup (CrazyGames SDK init)
let last=performance.now();
function loop(now){
  const dt=Math.min(.033,(now-last)/1000);last=now;
  if(state==='play'&&!paused){update(dt);mt+=dt;if(mt>.24){mt=0;beep(PENT[mi++%8]*(score>15?2:1),.2,'sine',.025)}}
  if(state==='over')t2+=dt;else t2=0;
  for(const q of trail)q.l-=dt*2.5;trail=trail.filter(q=>q.l>0);
  for(const q of parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.l-=dt*1.5}parts=parts.filter(q=>q.l>0);
  shake=Math.max(0,shake-dt);
  if(state==='menu'){t+=dt}
  draw();if(state==='shop')drawShop();requestAnimationFrame(loop);
}
try{CrazyGames.SDK.init().then(()=>{CrazyGames.SDK.game.loadingStart();CrazyGames.SDK.game.loadingStop();try{sdkMute=!!CrazyGames.SDK.game.settings.muteAudio;CrazyGames.SDK.game.addSettingsChangeListener(s=>{sdkMute=!!s.muteAudio})}catch(e){}}).catch(()=>{})}catch(e){}
reset();requestAnimationFrame(loop);
