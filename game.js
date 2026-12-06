'use strict';
const $=id=>document.getElementById(id);
const profiles=[
 ['Fener İskelesi','Lantern Wharf',0,'AABACBA'],['Tuz Depoları','Salt Warehouses',0,'ABBCABCA'],['Gelgit Kapısı','Tide Gate',0,'ABCDBCAB'],
 ['Mercan Geçidi','Coral Passage',1,'BCACDBCA'],['Batık Tersane','Sunken Shipyard',1,'ABDBCDAB'],['Sis Çanı','Fog Bell',1,'ACDBDCBA'],
 ['Gece Vardiyası','Night Watch',2,'BCDCABDB'],['Fırtına Burnu','Storm Cape',2,'CDBCDABC'],['Son Fener','The Last Light',2,'BDCDACDBA']
];
let state;try{state=JSON.parse(localStorage.popeyeIsland||'{}')||{}}catch{state={}}
state.open=Math.max(0,Math.min(8,Number(state.open)||0));state.lang=state.lang||'tr';
const tr=(a,b)=>state.lang==='tr'?a:translate(state.lang,b),save=()=>{try{localStorage.popeyeIsland=JSON.stringify(state)}catch{}};
const pressed={},edges={};let play,mode='home',level=0,ctx,beat=0;
const native=()=>location.protocol==='capacitor:'||!!window.Capacitor?.isNativePlatform?.()||/PopeyeIslandAndroid/.test(navigator.userAgent);
function tone(f,d,type='triangle',v=.07){if(!ctx||ctx.state!=='running')return;const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ctx.destination);o.start();o.stop(t+d+.02)}
function sound(name){if(state.sound===2)return;if(name==='coin'||name==='bell')play.sound.play(name,{volume:.26});else tone(name==='jump'?440:105,.14,name==='jump'?'sine':'sawtooth')}
setInterval(()=>{if(mode!=='run'||state.sound||document.hidden)return;let notes=[62,69,71,69,66,64,62,57,64,67,69,67,64,61,57,0];let n=notes[beat%16];if(n)tone(440*2**((n-69+profiles[level][2]*2)/12),.20,'triangle',.038);if(beat%3===0)tone(beat%6?110:146.83,.32,'sine',.055);beat++},235);
function clearKeys(){for(const k in pressed)pressed[k]=false;for(const k in edges)edges[k]=false}
function screen(title,desc,items,kicker='POPEYE ISLAND'){
 clearKeys();$('hud').hidden=$('controls').hidden=true;const box=$('panel');box.replaceChildren();box.hidden=false;
 for(const [tag,value] of [['small',kicker],['h1',title],['p',desc]]){let el=document.createElement(tag);el.textContent=value;box.append(el)}
 const nav=document.createElement('nav');box.append(nav);for(const [label,fn] of items){const b=document.createElement('button');b.textContent=label;b.disabled=!fn;b.onclick=fn;nav.append(b)}
}
function audioButton(){return [[tr('Ses','Sound')+' '+['♫','♪','×'][state.sound||0],()=>{state.sound=((state.sound||0)+1)%3;save();mode==='pause'?pauseMenu():home()}]]}
function home(){mode='home';screen('Popeye Island',tr('Fırtına fenerleri söndürdü. Dokuz iskeleyi geç, nöbetçileri aş ve ışığı geri getir.','A storm darkened the coast. Cross nine wharves, outwit their guards and rekindle the lights.'),[[tr('Denize açıl','Set sail'),()=>start(state.open)],[tr('Seyir haritası','Sea chart'),chart],...audioButton(),[tr('Dil','Language'),languages]],'JAWK GAMES   ✦   1929')}
function chart(){mode='chart';screen(tr('Seyir haritası','Sea chart'),tr('Ulaştığın bir limanı seç.','Choose an unlocked port.'),[...profiles.map((p,i)=>[(i+1)+' · '+p[state.lang==='tr'?0:1],i<=state.open?()=>start(i):null]),[tr('Geri','Back'),home]])}
function languages(){screen(tr('Dil','Language'),'', Object.entries(languagesByCode).map(([code,row])=>[row[0],()=>language(code)]))}
function language(v){state.lang=v;save();home()}
function start(i){ctx||=new AudioContext();ctx.resume();level=i;play.build();resume()}
function resume(){clearKeys();mode='run';$('panel').hidden=true;$('hud').hidden=$('controls').hidden=false;$('full').hidden=native()}
function pauseMenu(){mode='pause';screen(tr('Mola','Paused'),profiles[level][state.lang==='tr'?0:1],[[tr('Devam','Resume'),resume],...audioButton(),[tr('Harita','Chart'),chart]])}
$('pause').onclick=pauseMenu;$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else{await document.documentElement.requestFullscreen();await screen.orientation?.lock?.('landscape')}}catch{}};
const bindings={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',ArrowUp:'jump',KeyW:'jump',KeyX:'hit',KeyJ:'hit'};
function input(k,v){if(v&&!pressed[k])edges[k]=true;pressed[k]=v}
onkeydown=e=>{if(e.code==='Escape'&&!e.repeat){if(mode==='run')pauseMenu();else if(mode==='pause')resume()}if(mode==='run'&&bindings[e.code]){e.preventDefault();input(bindings[e.code],true)}};
onkeyup=e=>{if(bindings[e.code])input(bindings[e.code],false)};
document.querySelectorAll('[data-key]').forEach(b=>{b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);input(b.dataset.key,true)};b.onlostpointercapture=b.onpointerup=b.onpointercancel=()=>input(b.dataset.key,false)});
document.onvisibilitychange=()=>{if(document.hidden&&mode==='run')pauseMenu()};window.addEventListener('blur',()=>{if(mode==='run')pauseMenu()});
class Coast extends Phaser.Scene{
 preload(){for(let i=0;i<3;i++)this.load.image('bg'+i,'assets/coast'+i+'.webp');this.load.spritesheet('crew','assets/crew.png',{frameWidth:192,frameHeight:192});for(let key of ['coin','bell'])this.load.audio(key,'assets/'+key+'.ogg');this.load.on('progress',p=>$('load').style.setProperty('--p',(100*p)+'%'))}
 create(){play=this;$('load').hidden=true;home()}
 build(){this.children.removeAll(true);this.tweens.killAll();this.platforms=[];this.foes=[];this.hooks=[];this.coins=[];this.clock=0;this.hp=3;this.score=0;this.respawnX=75;this.respawnY=400;this.safe=0;this.attack=0;this.cool=0;this.face=1;this.vy=0;this.grounded=false;this.check=false;this.zone=profiles[level][2];this.sky=this.add.image(0,0,'bg'+this.zone).setOrigin(0).setScrollFactor(0);
 let x=0;const chunks=profiles[level][3];for(let i=0;i<chunks.length;i++){const c=chunks[i],w={A:420,B:325,C:300,D:280}[c],y={A:405,B:379,C:350,D:326}[c];this.pier(x,y,w);
 if(i&&i!==Math.floor(chunks.length/2))this.enemy(x+w*.62,y,i%2?8:12,false,w*.29);
 if(c==='D'){const chain=this.add.graphics();this.hooks.push({x:x+54,y:y-159,chain,phase:i});}
 if(c==='C'||c==='D'){this.pier(x+80,y-91,105,true);this.token(x+130,y-128)}
 for(let j=0;j<3;j++)this.token(x+55+j*40,y-45-Math.sin(j*Math.PI/2)*16);
 if(i===Math.floor(chunks.length/2)){this.marker=x+40;this.markerY=y;this.flag(this.marker,y,false)}
 x+=w+[58,78,94,66][i%4]}
 this.pier(x,386,520);this.end=x+420;this.flag(this.end,386,true);if(level%3===2)this.enemy(x+228,386,12,true,115);
 this.hero=this.add.sprite(75,405,'crew',0).setDisplaySize(85,85).setOrigin(.5,1).setDepth(5);this.cameras.main.setScroll(0,0);this.hud()}
 pier(x,y,w,shelf=false){this.platforms.push({x,y,w});const g=this.add.graphics();g.fillStyle(0x35464a);if(!shelf)for(let i=12;i<w;i+=67){g.fillRect(x+i,y+9,12,550-y);g.lineStyle(5,0x695447);g.lineBetween(x+i,y+65,x+Math.min(i+62,w),y+15)}g.fillStyle(0x543d35);g.fillRect(x,y,w,19);g.fillStyle(0xc38d57);g.fillRect(x,y,w,7);g.lineStyle(2,0x735743);for(let i=0;i<w;i+=31){g.lineBetween(x+i,y,x+i+1,y+9);g.fillStyle(0x4d4640);g.fillCircle(x+i+5,y+4,1.5)}}
 flag(x,y,end){const g=this.add.graphics();g.fillStyle(0x543e37);g.fillRect(x,y-91,5,91);g.fillStyle(end?0xf7c964:0xd57152);g.fillTriangle(x+5,y-90,x+53,y-78,x+5,y-64);g.lineStyle(2,0xffedc4);g.strokeCircle(x+16,y-78,4)}
 token(x,y){const s=this.add.circle(x,y,8,0xf1bd57).setStrokeStyle(3,0x956b37);this.coins.push(s)}
 enemy(x,y,base,boss,range){const s=this.add.sprite(x,y,'crew',base).setOrigin(.5,1).setDisplaySize(boss?131:80,boss?131:80);this.foes.push({s,x,y,base,boss,range,life:boss?4:base===12?2:1,dir:-1,flash:0,hitTime:-1})}
 hud(){let boss=this.foes.find(f=>f.boss&&f.life>0);$('status').textContent='⚓ '+(level+1)+'/9   ·   '+'♥'.repeat(Math.max(0,this.hp))+'   ·   ◉ '+this.score+(boss?'   ·   ☠ '+boss.life:'')}
 damage(fall=false){if(this.safe>0&&!fall)return;this.hp--;this.safe=1.5;sound('ouch');this.hud();if(this.hp<=0){mode='lost';screen(tr('Denize düştün','Lost at sea'),tr('Mürettebat seni limana çıkardı.','Your crew brought you back to port.'),[[tr('Tekrar dene','Try again'),()=>start(level)],[tr('Harita','Chart'),chart]]);return}if(fall){this.hero.setPosition(this.respawnX,this.respawnY);this.vy=0}else this.vy=-220}
 finish(){mode='won';state.open=Math.max(state.open,Math.min(8,level+1));state.best||={};state.best[level]=Math.max(state.best[level]||0,this.score);save();sound('bell');screen(level===8?tr('Kıyı aydınlandı!','The coast shines!'):tr('Fener yandı!','Light restored!'),tr('Toplanan sikke','Coins collected')+' · '+this.score+'   /   '+tr('Rekor','Best')+' · '+state.best[level],[[level===8?tr('Ana liman','Home port'):tr('Sonraki liman','Next port'),()=>level===8?home():start(level+1)],[tr('Harita','Chart'),chart]])}
 update(_,delta){if(mode!=='run')return;const dt=Math.min(.033,delta/1000),h=this.hero;this.clock+=dt;this.safe-=dt;this.attack-=dt;this.cool-=dt;
 const go=Number(!!pressed.right)-Number(!!pressed.left);if(go)this.face=go;
 if(edges.jump&&this.grounded){this.vy=-575;this.grounded=false;sound('jump')}if(edges.hit&&this.cool<=0){this.attack=.32;this.cool=.46;sound('hit')}edges.hit=edges.jump=false;
 const old=h.y;h.x=Phaser.Math.Clamp(h.x+go*275*dt,20,this.end+35);this.vy+=1420*dt;h.y+=this.vy*dt;this.grounded=false;
 for(const p of this.platforms)if(this.vy>=0&&old<=p.y+1&&h.y>=p.y&&h.x+12>p.x&&h.x-12<p.x+p.w){h.y=p.y;this.vy=0;this.grounded=true;break}
 h.setFrame(this.attack>0?(this.attack>.22?4:5):this.safe>1.14?6:!this.grounded?3:go?1+Math.floor(this.clock*9)%2:0).setFlipX(this.face<0).setAlpha(this.safe>0&&Math.floor(this.clock*12)%2?.5:1);
 if(h.y>590){this.damage(true);return}
 for(const c of this.coins)if(c.active&&Math.abs(c.x-h.x)<31&&Math.abs(c.y-h.y+39)<44){c.destroy();this.score++;sound('coin');this.hud()}
 for(const f of this.foes){if(f.life<=0)continue;const s=f.s,dx=h.x-s.x,near=Math.abs(dx)<(f.boss?77:52)&&Math.abs(h.y-f.y)<65;
 f.flash-=dt;if(!near){s.x+=f.dir*(f.boss?80:48+this.zone*9)*dt;if(Math.abs(s.x-f.x)>f.range)f.dir=s.x>f.x?-1:1}else f.dir=dx<0?-1:1;
 const phase=(this.clock+s.y*.01)%1.45;s.setFlipX(f.dir<0).setFrame(f.base+(near&&phase>.65?2:Math.floor(this.clock*6)%2)).setAlpha(f.flash>0?.55:1);
 if(this.attack>0&&this.attack<.25&&f.flash<=0&&Math.abs(dx)<(f.boss?99:86)&&Math.abs(h.y-f.y)<80&&dx*this.face<=10){f.life--;f.flash=.48;if(!f.life){s.setFrame(f.base+3);this.tweens.add({targets:s,alpha:0,duration:750})}this.hud()}else if(near&&phase>1.04&&f.life>0){this.damage();if(mode!=='run')return}}
 for(const hook of this.hooks){
 const angle=Math.sin(this.clock*1.8+hook.phase)*.77,tipX=hook.x+Math.sin(angle)*125,tipY=hook.y+Math.cos(angle)*125;
 const g=hook.chain;g.clear();g.lineStyle(4,0x384e4c);g.lineBetween(hook.x,hook.y,tipX,tipY);g.fillStyle(0xab7747);g.fillCircle(hook.x,hook.y,8);g.lineStyle(7,0x30454a);g.beginPath();g.arc(tipX,tipY+7,10,0,Math.PI*1.55);g.strokePath();
 if(Math.abs(h.x-tipX)<20&&Math.abs(h.y-35-tipY)<31){this.damage();if(mode!=='run')return}}
 if(!this.check&&h.x>=this.marker){this.check=true;this.respawnX=this.marker+10;this.respawnY=this.markerY;sound('bell')}
 if(h.x>=this.end-8&&!this.foes.some(f=>f.boss&&f.life>0)){this.finish();return}
 let width=this.scale.width;this.sky.setDisplaySize(Math.max(width,1100),540);this.cameras.main.scrollX=Phaser.Math.Clamp(h.x-width*.35,0,Math.max(0,this.end+100-width))}
}
const width=()=>Math.round(innerWidth*540/innerHeight);
const game=new Phaser.Game({type:Phaser.AUTO,parent:'canvas',width:width(),height:540,backgroundColor:'#436670',scene:Coast,banner:false,scale:{mode:Phaser.Scale.NONE},render:{antialias:true}});
function resize(){game.scale.resize(width(),540);game.canvas.style.width='100%';game.canvas.style.height='100%'}window.addEventListener('resize',resize);game.events.once('ready',resize);
