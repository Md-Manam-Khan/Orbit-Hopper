// update.js: per-frame simulation (orbit, flight, latching, collisions)
function update(dt){
  t+=dt;p.cool-=dt;
  for(const m of mines)m.x=m.bx+Math.sin(t*m.sp+m.ph)*m.amp;
  for(const a of anchors)if(a.mv)a.x=Math.max(60,Math.min(W-60,a.bx+Math.sin(t*1.1+a.ph)*a.amp));
  if(p.mode==='orbit'){
    p.a+=p.dir*((260+Math.min(score,40)*4)/p.rad)*dt;
    p.x=p.anc.x+Math.cos(p.a)*p.rad;p.y=p.anc.y+Math.sin(p.a)*p.rad;
  }else{
    p.x+=p.vx*dt;p.y+=p.vy*dt;
    for(const a of anchors){
      if(a.i===p.last&&p.cool>0)continue;
      const d=Math.hypot(p.x-a.x,p.y-a.y);
      if(d<62){
        p.rad=Math.max(34,d);p.a=Math.atan2(p.y-a.y,p.x-a.x);
        const cr=(p.x-a.x)*p.vy-(p.y-a.y)*p.vx;p.dir=cr>=0?1:-1;
        p.anc=a;p.mode='orbit';
        if(a.i>score){score=a.i;beep(520+Math.min(score,30)*12,.12);
          for(let i=0;i<10;i++)parts.push({x:a.x,y:a.y,vx:R(-120,120),vy:R(-120,120),l:1})}
        break;
      }
    }
    if(p.x<-60||p.x>W+60||p.y<camY-80||p.y>camY+H+60)return die();
  }
  for(const m of mines)if(Math.hypot(p.x-m.x,p.y-m.y)<m.r+6){if(shield){shield=0;m.y=1e9;shake=.3;beep(200,.2,'square');for(let i=0;i<20;i++)parts.push({x:p.x,y:p.y,vx:R(-200,200),vy:R(-200,200),l:1})}else return die()}
  for(const it of items)if(!it.d&&Math.hypot(p.x-it.x,p.y-it.y)<20){it.d=1;if(it.k==='g'){gems++;beep(880,.07)}else{shield=1;beep(660,.2,'triangle')}}
  if(p.y>camY+H+40)return die();
  trail.push({x:p.x,y:p.y,l:1});
  camY=Math.min(camY,p.y-H*.65);
  gen();
  anchors=anchors.filter(a=>a.y<camY+H+200);mines=mines.filter(m=>m.y<camY+H+200);items=items.filter(i=>!i.d&&i.y<camY+H+200);
}
