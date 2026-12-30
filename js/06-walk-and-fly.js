// 步行與飛行導覽　（原第三版第 1719–1815 行）
let mode='orbit',keys=new Set(),foot=new V(),yaw=0,tilt=0,elapsed=0,segment=-1,hold=false
const steps=[
 ['西門',-25,76,23,28,72,6],['榕榕大道',46,72,29,149,70,5],['圖書館',164,106,38,241,93,11],['人言大樓',222,43,19,223,-16,20],['工學館',217,39,43,141,16,7],['大草坪',175,-14,56,119,-102,5],['學思樓',107,-188,39,33,-231,15],['體育館',258,-145,56,230,-233,12],['綜合運動場',378,-113,91,276,-156,3],['共善樓',511,-95,49,446,16,5],['春雨塘',382,96,45,320,73,3],['丘逢甲紀念館',163,75,29,179,131,10]]
const spots={
 '第一招待所':[113.4,-14.3,132,-25,2.1],'人文社會館':[286,-58.5,291,-44,7.3],'電子通訊館':[345,-54.2,345,-45,7.4],'文華創意中心':[-5.45,-188.5,4,-190,5],'西門':[-6,77,9,76,6],'榕榕大道':[40,72,146,68,2],'人言大樓':[223,33,223,-15,20],'工學館':[218,20,180,21,8],'圖書館':[198,92,222,92,9],'丘逢甲紀念館':[181,88,178,123,8],'共善樓':[370,37.4,425,35,6],'行政大樓':[54,76,54,92,6],'土木水利館':[50,-132,46,-157,10],'大草坪':[122,-60,119,-132,3],'學思樓':[84,-201,42,-231,14],'綜合運動場':[276,-113,284,-222,8],'體育館':[232,-161,217,-208,10],'商學大樓':[331,96,331,112,6],'忠勤樓':[51,76,51,49,11],'春雨塘':[318,51,342,85,3],'資訊電機館':[322,51,322,40,7],'理學大樓':[120,-118,115,-148,7]}
const control=byId('journey'),walk=byId('walk'),fly=byId('fly'),headline=byId('status')
function inside(p,x,y){
 let yes=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
 let [X,Y]=p[i],[U,Z]=p[j];if((Y>y)!==(Z>y)&&x<(U-X)*(y-Y)/(Z-Y)+X)yes=!yes
 }
 return yes
}
const railBox=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]
const obstacles=[...cityFootprints.map(b=>b[1]),railBox(194,-42,58,29),railBox(211,-13,24,5.4),railBox(218,36,12,4),railBox(7.55,63.6,3.5,10.9),railBox(4.8,82.3,9.6,8.5),railBox(325.9,110,10.2,6.7),railBox(44.2,-148.85,6.35,3.86),railBox(36,-158.3,7.1,4.1),railBox(103,-146.5,22,1.8),railBox(215.94,84,7.9,16),railBox(457,-52,10,31),railBox(378.9,37.8,3.4,3.4),railBox(170,114,16,10),railBox(373,-49,2.5,78),railBox(374.8,50,2,23),railBox(204,-5,2,36),railBox(240,-5,2,36),...B.filter(b=>b.n!=='忠勤樓').map(b=>b.p),railBox(15.7,7,69.3,11.25),railBox(15.7,18,16,33.47),railBox(70,18,15,32.55),railBox(31.5,38.4,7,13.57),railBox(62.8,38.4,7.6,13.57),...[40,45.7,51.97].flatMap(y=>[42.3,44.04,57.36,59.1].map(x=>railBox(x-.62,y-.63,1.24,1.26))),P[405302428],P[405302430],P[772937226],P[283040779],P[283040783],P[102535540]]
function accessible(x,y){return x>-48&&x<555&&y>-281&&y<175&&!obstacles.some(p=>inside(p,x,y))&&!trees.some(([X,Y,r])=>Math.hypot(X-x,Y-y)<r*.09+.14)}
function changeMode(next){
 leaveSheet()
 hidePano();pause();keys.clear();pointers.clear();hold=false;mode=next;document.body.dataset.mode=mode
 contextGroup.visible=atmosphere.visible=farGround.visible=next!=='orbit';s.fog=atmosphere.visible?haze:null
 control.hidden=next==='orbit';walk.classList.toggle('on',mode==='walk');fly.classList.toggle('on',mode==='fly')
 byId('hint').textContent=next==='walk'?'拖曳環視 · WASD 或方向鍵移動 · Esc 返回':next==='fly'?'自動飛行 · 可暫停或切換站點 · Esc 返回':'拖曳旋轉　右鍵平移　滾輪縮放　點名稱看近景'
 byId('pad').hidden=next!=='walk';byId('flightControls').hidden=next!=='fly';byId('hold').textContent='暫停'
 info.hidden=true;path.setAttribute('d','');for(let {tag} of tags)tag.hidden=true
}
function startWalk(n){
 if(!n||!sites.has(n))n='西門'
 let b=sites.get(n),[X,Y]=b.a,p=spots[n]
 if(!p){
 let radius=12
 for(;radius<=108&&!p;radius+=3)for(let a0 of [0,pi,pi*.5,-pi*.5,.785,-.785,2.35,-2.35]){
 let x=X+radius*sn(a0),y=Y+radius*cs(a0)
 if(accessible(x,y)){p=[x,y,X,Y,b.h*.38];break}
 }
 }
 if(!p)p=spots['西門']
 let [x,y,x1,y1,h]=p
 for(let r=0;r<12&&!accessible(x,y);r++){x=p[0]+Math.round(cs(r*2.4)*(r+1));y=p[1]+Math.round(sn(r*2.4)*(r+1))}
 changeMode('walk');selected=pick.value=n;foot.set(x,1.66,y);yaw=Math.atan2(x1-x,y-y1);tilt=Math.atan2(h-1.66,Math.hypot(x1-x,y1-y))
 headline.textContent='步行起點 · '+n
}
function startTour(i=0){
 changeMode('fly');selected=pick.value='';elapsed=i*8;segment=i;headline.textContent=String(i+1).padStart(2,'0')+' / '+steps.length+'　'+steps[i][0];pick.value=steps[i][0]
}
function travel(dt){
 if(mode==='walk'){
 let f=Number(keys.has('w')||keys.has('arrowup'))-Number(keys.has('s')||keys.has('arrowdown'))
 let r=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft'))
 let speed=(keys.has('shift')?10:4.8)*dt/Math.max(1,Math.hypot(f,r))
 let dx=(f*sn(yaw)+r*cs(yaw))*speed,dz=(-f*cs(yaw)+r*sn(yaw))*speed
 if(dx||dz){
 let count=Math.ceil(speed/.22)
 for(let i=0;i<count;i++){
 if(accessible(foot.x+dx/count,foot.z))foot.x+=dx/count
 if(accessible(foot.x,foot.z+dz/count))foot.z+=dz/count
 }
 dirty=true
 }
 cam.position.copy(foot);cam.fov=72
 cam.lookAt(foot.x+sn(yaw)*cs(tilt),foot.y+sn(tilt),foot.z-cs(yaw)*cs(tilt))
 byId('comp').style.transform='rotate('+(-yaw)+'rad)'
 }else{
 if(!hold){elapsed=Math.min(steps.length*8-3.05,elapsed+dt);dirty=true}
 let i=Math.floor(elapsed/8),t=elapsed%8
 let [n,x,y,z,u,v,h]=steps[i],next=steps[(i+1)%steps.length]
 if(segment!==i){segment=i;headline.textContent=String(i+1).padStart(2,'0')+' / '+steps.length+'　'+n;pick.value=n}
 let q=Math.min(1,t/5),ease=T.MathUtils.smootherstep(t,5,8)
 let offset=new V(x-u,z-h,y-v).applyAxisAngle(new V(0,1,0),.29*q)
 let eye=new V(u,h,v).add(offset),aim=new V(u,h,v)
 eye.lerp(new V(next[1],next[3],next[2]),ease);eye.y+=57*sn(pi*ease)
 aim.lerp(new V(next[4],next[6],next[5]),ease)
 cam.position.copy(eye);cam.fov=58;cam.lookAt(aim)
 byId('comp').style.transform='rotate('+Math.atan2(eye.x-aim.x,eye.z-aim.z)+'rad)'
 if(elapsed>=steps.length*8-3.05){hold=true;byId('hold').textContent='重播'}
 }
 atmosphere.position.copy(cam.position);cam.zoom=1;cam.near=.08;cam.far=1350
 if(cam.view?.enabled)cam.clearViewOffset()
 cam.updateProjectionMatrix()
}
walk.onclick=()=>mode==='walk'?full():startWalk(pick.value)
fly.onclick=()=>mode==='fly'?full():startTour()
byId('quit').onclick=()=>full()
byId('hold').onclick=()=>{if(elapsed>=steps.length*8-3.05)return startTour();hold=!hold;byId('hold').textContent=hold?'繼續':'暫停';dirty=true}
byId('prev').onclick=()=>startTour((segment+steps.length-1)%steps.length)
byId('next').onclick=()=>startTour((segment+1)%steps.length)
window.addEventListener('keydown',t=>{
 let k=t.key.toLowerCase()
 if(k==='escape'){if(solo)focusOn(selected);else if(!pano.hidden)hidePano();else full();return}
 if(mode==='walk'&&['w','s','a','d','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(k)&&t.target!==pick){t.preventDefault();keys.add(k)}
})
window.addEventListener('keyup',t=>keys.delete(t.key.toLowerCase()))
window.addEventListener('blur',()=>keys.clear())
for(let b of document.querySelectorAll('[data-k]')){
 b.onpointerdown=t=>{b.setPointerCapture(t.pointerId);keys.add(b.dataset.k)}
 b.onlostpointercapture=b.onpointerup=b.onpointercancel=()=>keys.delete(b.dataset.k)
}

