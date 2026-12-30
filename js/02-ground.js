// 地面貼圖：道路、草地、球場、樹影（畫在一張 4096×3072 的畫布上）　（原第三版第 93–204 行）
// Ground atlas in local east / south metres
const atlas=document.createElement('canvas');atlas.width=4096;atlas.height=3072
const ctx=atlas.getContext('2d'),unit=4096/640
ctx.scale(unit,unit);ctx.translate(60,294)
function route(p,c,w,fill=false){
 ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y))
 if(fill){ctx.fillStyle='#'+c;ctx.fill()}else{ctx.strokeStyle='#'+c;ctx.lineWidth=w;ctx.stroke()}
}
function area(id,c){route(P[id],c,0,true)}
function rect(x,y,w,d,c){ctx.fillStyle='#'+c;ctx.fillRect(x,y,w,d)}
function circle(x,y,r,c,w){ctx.beginPath();ctx.arc(x,y,r,0,tau);if(w){ctx.lineWidth=w;ctx.strokeStyle='#'+c;ctx.stroke()}else{ctx.fillStyle='#'+c;ctx.fill()}}
rect(-60,-294,640,480,'c9c7ba')
for(let i=0;i<10;i++)rect(396+i*11,90,9,48,'c1bfb3')
area(117611276,'b6b7a1');area(1094423062,'809252')
for(let i of [117611285,117611265,117611280,273423114,283040781])area(i,'748c49')
for(let i of [405974258,1473277897,405302432,405302431])area(i,'858684')
for(let [x,y,n,m] of [[408,-253,26,5],[16,119,27,2]])for(let j=0;j<m;j++)for(let i=0;i<n;i++)rect(x+i*2.8,y+j*10,.13,5,'d4d3c5')
ctx.lineJoin='round';ctx.lineCap='round'
for(let [p,w] of [[[[ -11,-294],[0,185]],13],[[[-60,-268],[363,-278],[580,-280]],12],[[[-60,169],[380,154],[580,151]],11],[[[537,-294],[542,185]],19],[[[-60,79],[1,77]],10],[[[374,-279],[378,72],[390,157]],8],[[[379,84],[541,81]],8]]){
 route(p,'e6dfd1',w+4);route(p,'686d70',w);ctx.setLineDash([4,6]);route(p,'f6e5ad',.24);ctx.setLineDash([])
}
for(let i=0;i<9;i++)rect(-6,71+i*1.5,12,.7,'ecebe1')
for(let [p,w] of lines){route(p,'969687',w+.55);route(p,w>5?'999996':'d1c9bb',w)}
area(405321663,'b19883');area(405035046,'af7760')
for(let x=195;x<253;x+=3.1)rect(x,-15,.1,62,'9f907e')
for(let y=-15;y<48;y+=3.1)rect(196,y,56,.1,'a19380')
for(let x=195;x<253;x+=.55)rect(x,-15,.04,61,'bb917c')
for(let y=-15;y<46;y+=.38)rect(195,y,57,.036,'c79279')
for(let i=0;i<3;i++){
 let y=-9+16*i
 route([[223,y],[236,y+8],[223,y+16],[210,y+8],[223,y]],'b6a291',.55)
}
for(let x of [201,242])rect(x,-6,3,43,'729446')
route([[224,39],[225,53]],'b68c6e',10)
rect(368,-53,17,131,'b4b1ac');rect(373,-49,2.6,79,'697842')
for(let i=0;i<230;i++)rect(368+R()*15,32+R()*42,.6+R(),.48,R()<.6?'959691':'c1bdb3')
for(let i=0;i<44;i++)rect(368,34+i*.95,17,.045,'84827f')
rect(375,50,1.8,23,'658047')
rect(198,56,23,60,'b4b1a3')
for(let i=0;i<8;i++)rect(198,56+i*8,23,.33,'dbd7c7')
for(let i=0;i<4;i++)rect(198+i*7,56,.33,60,'dbd7c7')
for(let i of [405302428,405302430,772937226,102535540,283040783]){route(P[i],'dbd6c7',2);area(i,'477e79')}
route([[400,-153],[416,-149],[429,-159],[437,-148]],'628c87',14);circle(411,-147,14,'527a74')

area(402105184,'aa503d');area(402105185,'607f49')
ctx.save();ctx.translate(276,-156);ctx.rotate(-.022)
for(let i=-5;i<5;i++)rect(i*10,-35,10,70,i%2?'789053':'6a894b')
for(let i=0;i<9;i++){
 let r=36.3+i*1.18;ctx.beginPath();ctx.arc(43,0,r,-pi/2,pi/2);ctx.arc(-43,0,r,pi/2,pi*1.5);ctx.closePath();ctx.lineWidth=.113;ctx.strokeStyle='#f7d8bf';ctx.stroke()
}
for(let x of [-50,50]){rect(x,-35,.16,70,'eee9c8');rect(x*.68,-19,.16,38,'eee9c8');for(let y of [-19,19])rect(Math.min(x,x*.68),y,16,.16,'eee9c8')}
for(let y of [-35,35])rect(-50,y,100,.16,'eee9c8')
rect(0,-35,.16,70,'eee9c8');circle(0,0,9,'eee9c8',.17);ctx.restore()
area(283040775,'677967');area(283040774,'518476');area(283040773,'ab6854')
function court(x,y,w,d,c,b){
 rect(x,y,w,d,c);ctx.strokeStyle='#fff7dc';ctx.lineWidth=.14;ctx.strokeRect(x,y,w,d);rect(x+w/2,y,.13,d,'fff7dc')
 if(b){circle(x+w/2,y+d/2,1.7,'fff7dc',.12);for(let a of [x,x+w-5]){rect(a,y+d/2-2.2,5,4.4,'b46c4c');circle(a+2.5,y+d/2,2.1,'faf1df',.1)}}
 else for(let t of [.18,.82])rect(x+t*w,y,.13,d,'fff7dc')
}
for(let i=0;i<3;i++)for(let j=0;j<2;j++)court(243+i*30,-85+j*15.2,28,14,'548375',1)
for(let i=0;i<2;i++)for(let j=0;j<2;j++){court(189+i*26,-87+j*16,23.7,11,'567676');court(336+i*17,-89+j*16,15,10,'b45c47')}
area(283040779,'2696ac');for(let i=0;i<10;i++){rect(293,-239+i*2.45,49,.2,'deecdb');rect(295,-238+i*2.45,45,.25,'235d7f')}
for(let i=0;i<4400;i++){
 let x=384+R()*139,y=-259+R()*334
 if(y<-205&&x<492)continue
 ctx.globalAlpha=.08;circle(x,y,1+R()*2.4,R()<.5?'b4b86f':'364b2a')
}
ctx.globalAlpha=1
// Clear only procedurally planted trees inside doors, light wells and roof walks.
for(let i=trees.length-1;i>=0;i--){
 const [x,y]=trees[i]
 if((x>45&&x<59&&y>53&&y<91)||(x>105&&x<123&&y< -90&&y> -145)||(x>43&&x<63&&y> -150&&y< -135)||(x>319&&x<335&&y>84&&y<104)||(x>388&&x<523&&y>29&&y<63)||(Math.hypot(x-217,y-92)<10))trees.splice(i,1)
}
function courtyard(x,y,w,d){
 return [[x,y],[x+w,y],[x+w,y+d],[x,y+d],[x,y]]
}
const wells=[[255.3,71.35,6.12,5.05],[243,81.42,11.7,4.35],[243,99.2,11.7,4.6],[255.3,108.72,6.12,8.67],[266.7,90.5,4.25,4.2]]
for(let b of B){
 if(b.n==='第一招待所')b.p=[[122.6,-32.32],[140.03,-32.98],[140.6,-18.42],[132.1,-18.14],[131.89,-24.56],[122.89,-24.13],[122.6,-32.32]]
 if(b.n==='圖書館'){
  b.holes=wells.map(r=>courtyard(...r))
  // East-side recess shown on the fourth-floor plan.
  b.p.splice(2,0,[276.25,89.85],[271.48,89.9],[271.52,95],[276.32,94.96])
 }
 if(b.n==='忠勤樓')b.holes=[courtyard(31.5,18,38.8,20.6)]
}
route([[380,32],[445,20],[509,-12],[527,1],[522,75],[380,65]],'b4b5b4',0,true)
for(let i=0;i<2200;i++){
 let x=380+(i*47%140),y=37+(i*77%289)/10
 rect(x,y,.47,.47,i%4?'cdcdc9':'787877')
}
route([[453,29],[516,0],[526,2],[526,36],[512,36]],'79944d',0,true)
route([[457,29],[514,3],[524,5],[524,34],[515,35],[457,29]],'507036',1.42)
route([[465,30],[514,7],[521,8],[521,32],[515,32],[465,30]],'9caa64',.59)
for(let x=477;x<524;x+=7.82)route([[x,31+(x-477)*.029],[x,Math.max(7,29-(x-460)*.43)]],'697f40',.31)
rect(195,80,28,24,'b1ae9f')
for(let i=0;i<=6;i++)rect(195,80+4*i,28,.21,'d4ccbd')
for(let i=0;i<7;i++)rect(196+4*i,80,.21,24,'d4ccbd')
rect(194,91.5,28,1,'dfd4bf')
rect(3.5,81.7,13.6,9,'b5aaa0')

for(let b of B){
 ctx.save();ctx.shadowColor='#172018af';ctx.shadowBlur=25;route(b.p,'575846',1,true);ctx.restore();for(let p of b.holes)route(p,'899270',0,true)
}
for(let [x,y,r] of trees){
 if(Math.hypot(x-217,y-92)<10)continue;let grad=ctx.createRadialGradient(x,y,0,x,y,r*1.4);grad.addColorStop(0,'#101e0ab3');grad.addColorStop(1,'#18300e00');ctx.fillStyle=grad;ctx.fillRect(x-r*1.4,y-r*1.4,r*2.8,r*2.8)
}
let pixels=ctx.getImageData(0,0,4096,3072)
for(let i=0;i<pixels.data.length;i+=4){let a=(R()-.5)*22;for(let k=0;k<3;k++)pixels.data[i+k]+=a}
ctx.putImageData(pixels,0,0)
const tex=new T.CanvasTexture(atlas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
const ground=new T.Mesh(new T.PlaneGeometry(640,480),new T.MeshStandardMaterial({map:tex}));ground.position.set(260,0,-54);ground.rotation.x=-pi/2;ground.receiveShadow=true;s.add(ground)
