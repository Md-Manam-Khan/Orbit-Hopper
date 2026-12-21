function draw()
{
  g.fillStyle='#0b0b1e';g.fillRect(0,0,W,H);
  g.save();
  if(shake>0)g.translate(R(-6,6)*shake*2,R(-6,6)*shake*2);
  for(let i=0;i<40;i++){const sx=(i*137)%W,sy=((i*251-camY*.3)%H+H)%H;g.fillStyle='rgba(255,255,255,.25)';g.fillRect(sx,sy,2,2)}
  g.translate(0,-camY);
  for(const a of anchors)
    {
    const cur=state==='play'&&p.anc===a;
    g.strokeStyle=cur?'rgba(0,255,200,.5)':'rgba(120,140,255,.18)';g.lineWidth=2;
    g.beginPath();g.arc(a.x,a.y,cur?p.rad:55,0,6.283);g.stroke();
    g.fillStyle=cur?'#00ffc8':(a.mv?'#ff9f43':'#7a8cff');g.shadowColor=g.fillStyle;g.shadowBlur=lowFx?0:14;
    g.beginPath();g.arc(a.x,a.y,9,0,6.283);g.fill();g.shadowBlur=0;
  }
  for(const m of mines)
    {
    g.fillStyle='#ff3d5a';g.shadowColor='#ff3d5a';g.shadowBlur=lowFx?0:14;
    g.beginPath();
    for(let k=0;k<8;k++){const r=k%2?m.r*.6:m.r*1.2,an=k*Math.PI/4+t*2;g.lineTo(m.x+Math.cos(an)*r,m.y+Math.sin(an)*r)}
    g.closePath();g.fill();g.shadowBlur=0;
  }
  for(const it of items){g.shadowBlur=lowFx?0:12;if(it.k==='g'){g.fillStyle=g.shadowColor='#7df';g.save();g.translate(it.x,it.y);g.rotate(t*2);g.fillRect(-5,-5,10,10);g.restore()}else{g.fillStyle=g.shadowColor='#5cf';g.beginPath();g.arc(it.x,it.y,9,0,6.283);g.fill();g.shadowBlur=0;g.fillStyle='#0b0b1e';g.font='700 12px system-ui';g.fillText('S',it.x,it.y+4)}g.shadowBlur=0}
  for(const q of trail){g.fillStyle='rgba(255,220,80,'+q.l*.5+')';g.beginPath();g.arc(q.x,q.y,5*q.l,0,6.283);g.fill()}
  for(const q of parts){g.fillStyle='rgba(255,255,255,'+q.l+')';g.fillRect(q.x,q.y,3,3)}
  if(state!=='over'){g.fillStyle=g.shadowColor=(SKINS[sel]||SKINS[0]).c;g.shadowBlur=lowFx?0:16;g.beginPath();g.arc(p.x,p.y,7,0,6.283);g.fill();g.shadowBlur=0;if(shield){g.strokeStyle='#5cf';g.lineWidth=2;g.beginPath();g.arc(p.x,p.y,14,0,6.283);g.stroke()}}
  if(state==='play'&&p.mode==='orbit'&&(runs<3||score<5)){g.save();g.setLineDash([6,8]);g.strokeStyle='rgba(255,216,74,.45)';g.lineWidth=2;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-Math.sin(p.a)*p.dir*170,p.y+Math.cos(p.a)*p.dir*170);g.stroke();g.restore()}
  g.restore();
  if(PW<W){g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,0,PX,H);g.fillRect(PX+PW,0,PX,H);g.strokeStyle='rgba(120,140,255,.25)';g.lineWidth=2;g.beginPath();g.moveTo(PX,0);g.lineTo(PX,H);g.moveTo(PX+PW,0);g.lineTo(PX+PW,H);g.stroke()}
  g.textAlign='center';g.fillStyle='#fff';
  if(state==='play'){g.font='700 44px system-ui';g.fillText(score,W/2,70);g.font='600 18px system-ui';g.textAlign='left';g.fillStyle='#7df';g.fillText('◆ '+gems,16,34);g.textAlign='right';g.fillStyle='#889';g.fillText(muted?'🔇 M':'🔊 M',W-16,34);g.textAlign='center';
    if(paused){g.fillStyle='rgba(11,11,30,.75)';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font='700 30px system-ui';g.fillText('PAUSED - tap to resume',W/2,H/2)}}
  if(state==='menu'||state==='over'){
    g.fillStyle='rgba(11,11,30,.7)';g.fillRect(0,0,W,H);g.fillStyle='#00ffc8';
    g.font='800 '+Math.min(54,W/9)+'px system-ui';g.fillText(state==='menu'?'ORBIT HOPPER':'GAME OVER',W/2,H*.33);
    g.fillStyle='#fff';g.font='500 20px system-ui';
    if(state==='over'){g.font='700 36px system-ui';g.fillText('Score '+score,W/2,H*.43);g.font='500 20px system-ui';}
    g.fillText('Best '+best+'    ◆ '+total,W/2,H*.5);
    if(state==='over'&&newBest){g.fillStyle='#ffd84a';g.fillText('NEW BEST!',W/2,H*.55)}
    g.fillStyle='#ffd84a';g.fillText(state==='menu'?'Tap / Space to start':'Tap / Space to retry',W/2,H*.6);
    g.strokeStyle='#7df';g.lineWidth=2;g.strokeRect(W/2-90,H*.8-26,180,52);g.fillStyle='#7df';g.fillText('SKINS  \u25c6 '+total,W/2,H*.8+7);
    if(state==='menu'){g.fillStyle='#aab';g.font='400 16px system-ui';g.fillText('Orbit an anchor. Tap to release. Latch the next one.',W/2,H*.68);g.fillText('Avoid the red mines.',W/2,H*.72)}
  }
}