// shop.js: skin shop layout, taps and drawing
function cardPos(i){const w=Math.min(110,(W-40)/3),gx=(W-3*w-20)/2;return{x:gx+(i%3)*(w+10),y:H*.2+Math.floor(i/3)*120,w:w,h:104}}
function shopTap(x,y){
  if(Math.abs(x-W/2)<90&&Math.abs(y-H*.85)<26){state='menu';return}
  SKINS.forEach((s,i)=>{const c=cardPos(i);if(x>c.x&&x<c.x+c.w&&y>c.y&&y<c.y+c.h){
    if(owned.includes(i))sel=i;else if(total>=s.p){total-=s.p;owned.push(i);sel=i;beep(700,.2,'triangle')}else beep(150,.15,'square');saveShop()}})}
function drawShop(){
  g.fillStyle='rgba(11,11,30,.94)';g.fillRect(0,0,W,H);g.textAlign='center';
  g.fillStyle='#00ffc8';g.font='800 34px system-ui';g.fillText('SKINS',W/2,H*.1);
  g.fillStyle='#7df';g.font='600 20px system-ui';g.fillText('\u25c6 '+total,W/2,H*.1+32);
  SKINS.forEach((s,i)=>{const c=cardPos(i);g.strokeStyle=i===sel?'#ffd84a':'#445';g.lineWidth=2;g.strokeRect(c.x,c.y,c.w,c.h);
    g.fillStyle=g.shadowColor=s.c;g.shadowBlur=12;g.beginPath();g.arc(c.x+c.w/2,c.y+36,14,0,6.283);g.fill();g.shadowBlur=0;
    g.fillStyle='#fff';g.font='600 16px system-ui';g.fillText(s.n,c.x+c.w/2,c.y+70);
    g.fillStyle=i===sel?'#ffd84a':owned.includes(i)?'#8f8':'#7df';g.font='500 14px system-ui';
    g.fillText(i===sel?'SELECTED':owned.includes(i)?'OWNED':'\u25c6 '+s.p,c.x+c.w/2,c.y+92)});
  g.strokeStyle='#7df';g.lineWidth=2;g.strokeRect(W/2-90,H*.85-26,180,52);g.fillStyle='#7df';g.font='600 20px system-ui';g.fillText('BACK',W/2,H*.85+7);
}
