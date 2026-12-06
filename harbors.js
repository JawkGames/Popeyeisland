// Each character is one authored wharf. Encounter strings use the same indices.
const voyages = [
 ['AABACBACABAC','..w..w.d.w.d',3],
 ['ABACBCABACDBA','.w.ww.d.w.dw.',6],
 ['ABBACDBABCDBCA','.w.wd.w.wd.d..',4],
 ['ACBCABDCABCDBCA','.w.dw..dw.w.d..',7],
 ['ABDCABCDABCBDACA','.wd..w.d.wwd..d.',5],
 ['ACDBABCDCABDCABCA','.wd.ww.d.dww.d.d.',9],
 ['ABCDBCABDCACDBABCA','.wdd..ww.dw.dd.ww.',6],
 ['ACDBACDABDCBCDACBCA','.wd.wwdw.dd.wd.wdw.',10],
 ['ABDCDABCDBACDBCDCABA','.wd.dw.wdd.wd.wdd.w.',12]
];
const harborPalettes=[
 ['#91cdd0','#ffe0aa','#4a8c90','#d5ae80'],['#85b4af','#f9d291','#4d8287','#c0a881'],['#80aab4','#fbd4a3','#487784','#b29c78'],
 ['#da9680','#ffe6a9','#467b82','#c78c75'],['#b58283','#f6ce92','#547082','#b88b71'],['#97a4aa','#f2cca1','#607b86','#ac9988'],
 ['#374867','#adabab','#38576a','#827d80'],['#51566a','#c4afa4','#455b6b','#89818a'],['#424664','#e4b79b','#42576a','#99818a']
];
function paintHarbor(scene,length){
 // Render adjacent strips in world coordinates. A landmark crossing a seam is painted on both strips.
 let seed=7129+level*83;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const landmarks=[];let x=100;const styles=['wharf','sheds','bridge','ship','crane','beacon'];
 while(x<length-400){landmarks.push({x,type:styles[(landmarks.length+level)%5],size:.65+rand()*.55});x+=280+rand()*320}
 landmarks.push({x:scene.end,type:'beacon',size:1.4});
 const [sky,haze,water,stone]=harborPalettes[level];const ink='#39494d',wood='#886653',light='#eed6ac';
 const strip=1024;scene.harborKeys=[];
 for(let start=0;start<length;start+=strip){
 const key='shore-'+start;const tex=scene.textures.createCanvas(key,strip,540),c=tex.getContext();scene.harborKeys.push(key);
 const gradient=c.createLinearGradient(0,0,0,375);gradient.addColorStop(0,sky);gradient.addColorStop(1,haze);c.fillStyle=gradient;c.fillRect(0,0,strip,540);c.translate(-start,0);
 function poly(color,...points){c.fillStyle=color;c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);c.closePath();c.fill()}
 function rect(color,x,y,w,h){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function line(color,w,x,y,X,Y){c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
 for(let layer=0;layer<2;layer++){let pts=[];for(let i=start-16;i<=start+strip+16;i+=8)pts.push([i,290+layer*46+34*Math.sin(i/231+level)+22*Math.cos(i/(layer?97:145)+level*2)]);poly(layer?stone:haze,...pts,[start+strip+16,405],[start-16,405])}
 rect(water,start,369,strip,171);
 for(let i=Math.floor(start/71)-1;i<Math.ceil((start+strip)/71)+1;i++)for(let j=0;j<5;j++){const y=383+j*31+8*Math.sin(i*12+j*2);rect('#ffffff35',i*71+j*11,y,16+9*Math.cos(i+j),2)}
 for(const obj of landmarks){if(Math.abs(obj.x-start-strip/2)>strip/2+270)continue;c.save();c.translate(obj.x,371);c.scale(obj.size,obj.size);
 if(obj.type==='beacon'){poly(light,[-23,0],[-13,-145],[12,-145],[24,0]);poly('#ae5f49',[-18,-73],[17,-87],[19,-61],[-20,-47]);rect(ink,-17,-168,34,25);rect('#ffdb89',-10,-164,20,17);poly(ink,[-25,-168],[0,-188],[25,-168]);}
 if(obj.type==='ship'){poly(ink,[-145,-18],[124,-18],[101,0],[-111,0]);for(let m of [-61,29]){line(wood,3,m,-18,m,-139);poly(light,[m-4,-132],[m-4,-39],[m-65,-39]);poly('#b78566',[m+3,-113],[m+3,-40],[m+43,-40]);line(wood,1,m,-137,m+70,-18)}}
 if(obj.type==='sheds'||obj.type==='wharf'){for(let j=0;j<3;j++){let dx=j*52-80,h=45+12*(j%2);rect(stone,dx,-h,50,h);poly(wood,[dx-3,-h],[dx+23,-h-18],[dx+54,-h]);rect(ink,dx+10,-25,17,25);rect(light,dx+32,-36,10,12)}}
 if(obj.type==='bridge'){for(let i=-2;i<=2;i++){line(ink,5,i*44,-73,i*44,0);line(wood,3,i*44,-71,i*44+44,-32);line(wood,3,i*44,-32,i*44+44,-71)}rect(ink,-102,-78,232,8)}
 if(obj.type==='crane'){poly(wood,[-20,0],[-10,-152],[4,-152],[17,0]);line(ink,7,-5,-143,95,-187);line(ink,3,2,-99,95,-187);line(ink,2,90,-182,90,-60);rect(wood,72,-59,38,30);line(light,2,72,-59,110,-29)}
 c.restore()}tex.refresh();scene.add.image(start,0,key).setOrigin(0).setDepth(-10)}
}
