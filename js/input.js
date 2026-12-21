function pauseGame(){if(state==='play'&&!paused){paused=true;try{CrazyGames.SDK.game.gameplayStop()}catch(e){}}}
function tap(){if(paused){paused=false;try{CrazyGames.SDK.game.gameplayStart()}catch(e){}return}if(state==='shop'){state='menu';return}if(state==='menu')start();else if(state==='over'){if(t2>.5)start()}else release()}
let t2=0;
addEventListener('pointerdown',e=>{e.preventDefault();const x=e.clientX,y=e.clientY;if(x>W-90&&y<50){muted=!muted;return}if(state==='shop'){shopTap(x,y);return}if((state==='menu'||state==='over')&&Math.abs(x-W/2)<90&&Math.abs(y-H*.8)<26){state='shop';return}tap()});
addEventListener('blur',pauseGame);
addEventListener('visibilitychange',()=>{if(document.hidden)pauseGame()});
addEventListener('keydown',e=>{if(e.code==='KeyM'){muted=!muted;return}if(e.code==='Escape'||e.code==='KeyP'){if(e.repeat)return;if(paused)tap();else pauseGame();return}if(e.code==='Space'||e.code==='ArrowUp'){e.preventDefault();if(e.repeat)return;tap()}});