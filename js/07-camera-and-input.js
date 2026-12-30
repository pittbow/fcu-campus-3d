// 攝影機控制、滑鼠觸控、近景視角、樓層標示、每格畫面更新　（原第三版第 1816–1987 行）
function full(){changeMode('orbit');a=-.36;e=.86;dist=fit();target.set(255,4,-24);selected=pick.value='';info.hidden=true}
function resize(){W=innerWidth;H=innerHeight;
 let ruler=document.createElement('canvas').getContext('2d')
 ruler.font='700 '+(W<=780?'10':'12')+'px "Microsoft JhengHei",sans-serif'
 for(let t of tags)t.w=Math.ceil(ruler.measureText(t.b.n).width)+(W<=780?9:15)
 renderer.setSize(W,H);cam.aspect=W/H;cam.updateProjectionMatrix();if(mode==='orbit'){if(!selected)full();else if(pano.hidden)focusOn(selected)}dirty=true}
window.onresize=resize;resize();setLight(0)
const looks={
 '人言大樓':['球場側',[-.043,.2,151,223,-18,20],[pi+.031,.19,131,223,-37,20],'廣場側'],
 '共善樓':['北側空拍',[.158,.61,249,451,10,7],[3.27,.38,243,450,4,7],'南側空拍'],
 '圖書館':['俯瞰屋頂',[-1.37,.245,107,230,92,10],[-.42,1.17,145,250,92,10],'入口側'],
 '西門':['校名石柱',[-1.68,.22,49,12,76,6],[-1.25,.14,35,9,73,7],'校門全景'],
 '行政大樓':['弧形門廊',[3.33,.795,120,54,103,6],[3.05,.175,36,54,94,6]],
 '工學館':['東側近景',[.45,.52,156,145,24,7],[1.76,.177,78,185,17,9]],
 '忠勤樓':['中庭俯視',[-.08,.275,114,51,45,15],[.57,1.16,134,51,29,14]],
 '理學大樓':['入口近景',[.23,.49,154,128,-161,8],[.115,.166,49,114,-146,7]],
 '學思樓':['學思園側',[.66,.39,138,45,-224,16],[.99,.163,96,47,-228,15]],
 '土木水利館':['南側近景',[.51,.57,94,44,-166,9.14],[1.049,.254,62,45,-159,9.37]],
 '行政二館':['入口近景',[3.48,.64,104,119,113,7],[3.27,.225,49,119,95,7.5]],
 '人文社會館':['南側近景',[3.33,.38,94,288,-34,8.2],[.22,.405,42,289,-25,8.1]],
 '電子通訊館':['格柵近景',[3.31,.41,92,340,-35,9],[.11,.32,29,341,-26,8]],
 '丘逢甲紀念館':['入口近景',[3.29,.34,111,179,128,10],[3.2,.127,58,178,123,10]],
 '科學與航太館':['西北入口',[.31,.4,121,263,140,14],[2.907,.285,76,277,134,14]],
 '育樂館':['東側外梯',[1.45,.45,143,44,-91,8],[1.42,.21,77,71,-97,8]],
 '體育館':['弧形屋蓋',[-.14,.34,178,230,-230,11],[.62,.91,184,229,-231,12]],
 '資訊電機館':['南側門廊',[.03,.392,165,315,28,9],[-.21,.39,50,315,41,7]],
 '建築館':['中庭側',[1.86,.91,89,24,-16,7],[1.54,.37,45,34,-6,7]],
 '語文大樓':['中庭側',[.48,.85,95,59,-24,7],[.68,.25,24,59,-15,7]],
 '文華創意中心':['街道側',[-1.65,.43,172,7,-200,5],[-1.63,.143,49,6,-218,5]],
 '天主教立德中心':['入口側',[.31,.69,65,164,-158,3],[.01,.18,23,172,-145,3]],
 'i-Hub 智慧創新港':['南側入口',[.23,.46,76,344,-257,6],[.12,.21,43,337,-255,6]],
 '第一招待所':['瓦簷近景',[-1.11,.41,41,131,-25,2.4],[-1.188,.15,28,131,-25,2.4]],
 '學思園涼亭':['水岸側',[.61,.58,39,79,-209,3],[1.32,.24,24,79,-210,3]],
 '西門警衛室':['入口側',[-1.13,.42,32,9,85,2],[-1.72,.16,22,9,85,2]],
 '體育場看台':['座席側',[3.3,.54,139,277,-97,3],[3.2,.16,66,276,-100,2]],
 '車庫':['車道側',[.26,.58,45,65,152,2],[3.2,.23,25,65,148,2]],
 '校警隊':['入口側',[.18,.55,52,105,150,2],[3.17,.25,13,105,146,2]],
 '商學大樓':['玻璃門廳',[3.46,.4,133,335,124,18],[3.49,.259,67,331,115,10]]
}

function focusOn(name){
 if(!name)return full()
 changeMode('orbit');selected=pick.value=name;let b=sites.get(name),[x,y]=b.a
 let lon=(120.6465+x/101620).toFixed(6),lat=(24.1795-y/110760).toFixed(6)
 let size=b.p?Math.max(...b.p.map(([X,Y])=>Math.hypot(x-X,y-Y)))*2:100
 if(name==='共善樓'){x=451;y=9;size=167}
 if(name==='西門')size=44
 if(name==='學思樓'){x=46;y=-226}
 if(name==='圖書館'){x=234;y=92;size=64}
 if(name==='人言大樓'){size=82;y=-18}
 target.set(x,Math.max(2,b.h*.47),y)
 dist=Math.max(121,size*1.84,b.h*3.6)*Math.max(1,1.32*H/W)
 a=({圖書館:-1.56,西門:-1.8,共善樓:2.83,行政大樓:-2.87,行政二館:2.87,丘逢甲紀念館:-2.87,學思樓:.61,體育館:-.24,商學大樓:2.91,人言大樓:-.043})[name]??-.44
 e=name==='共善樓'?.48:name==='西門'?.21:name==='人言大樓'?.20:name==='圖書館'?.29:name==='學思樓'?.35:b.f?.56:.96
 const useView=([az,el,r,u,v,z])=>{pause();a=az;e=el;dist=r;target.set(u,z,v);dirty=true}
 if(looks[name])useView(looks[name][1])
 const link=(url,t)=>'<a target="_blank" rel="noopener" href="'+url+'">'+t+' ↗</a>'
 let level=b.detail?'<div class="level">'+(b.f?'地上 '+b.f+' 層'+(b.below?' · 地下 '+b.below+' 層':''):'露天階梯看台')+'</div><div class="method">'+b.l+'　'+link(b.src,'樓層依據')+'</div><div class="detail">'+b.detail+'</div><button id="inspect">'+(b.s==='kuma'||!b.f?'單獨檢視':'樓層檢視')+'</button><br>':b.id?'位置依公開圖資':'位置與造型為示意'
 const fieldViews= {"人文社會館": ["2026.12", "CIABIhB2-ANysrPG5hRsxc3rhxYh", 180], "電子通訊館": ["2025", "CIABIhADyc5UVQ6xD2fEZ04ABnAA", 180], "第一招待所": ["2010.11", "IxOHEAGvPJdCfsoGblSAqQ", 13], "文華創意中心": ["2025.08", "Gtt1Mi6C8bVdYKzp4whPRg", 90], "土木水利館": ["2026.12", "CIABIhBVDmqIqTl7f8N1wnVr7_CT", 270], "資訊電機館": ["2010.11", "qOnxI5VYqt060fmMw-0xSg", 250], "工學館": ["2010.11", "IxOHEAGvPJdCfsoGblSAqQ", 104]}
 let links=(b.id?link('https://www.openstreetmap.org/'+b.id,'地圖輪廓'):'')+(b.ref?link(b.ref,'實景照片'):'')
 let refs={"榕榕大道": "https://www.flickr.com/photos/fengchia-u/10991156163/in/album-72157638718701674", "工學館": "https://www.flickr.com/photos/fengchia-u/11185092576/in/album-72157638718701674", "丘逢甲紀念館": "https://www.flickr.com/photos/fengchia-u/10991110184/in/album-72157638718701674", "行政大樓": "https://www.flickr.com/photos/fengchia-u/10988208013/in/album-72157638718701674", "土木水利館": "https://www.flickr.com/photos/fengchia-u/9780560263/in/album-72157638718701674", "商學大樓": "https://www.flickr.com/photos/fengchia-u/10987994055/in/album-72157638718701674"}
 if(fieldViews[name]){let [month,id,hd]=fieldViews[name];links+=link('https://www.google.com/maps/@?api=1&map_action=pano&pano='+id+'&heading='+hd+'&pitch=14',month+' 街景')}
 if(refs[name])links+=link(refs[name],'校方相簿')
 if(name==='人言大樓')links+=link('https://www.flickr.com/photos/fengchia-u/10988086906/in/album-72157638718701674','球場側照片')+link('https://www.flickr.com/photos/fengchia-u/11096772203/in/album-72157638718701674','夜景照片')
 if(name==='圖書館')links+=link('https://www.taichung.gov.tw/909958/post','落成紀錄')+link('https://web.lib.fcu.edu.tw/library/node/956','樓層圖')
 if(b.s==='kuma')links+=link('https://www.twarchitect.org.tw/works/逢甲大學共善樓/','設計資料')
 let pos=name==='西門'?'24.17880,120.64645':lat+','+lon
 links+=link('https://www.google.com/maps/@?api=1&map_action=map&center='+pos+'&zoom=19&basemap=satellite','衛星圖')+link('https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+pos+(name==='西門'?'&heading=90':''),'附近街景')
 byId('describe').innerHTML='<strong>'+name+'</strong><div>'+level+'</div>'+links
 if(views[name]){
 let [date,pb,id,hd]=views[name]
 byId('describe').innerHTML+='<button id="compare">360° 全景對照</button><div>'+date+' 拍攝 · 需連網</div>'+link('https://www.google.com/maps/@?api=1&map_action=pano&pano='+id+'&heading='+hd,'另開全景')
 byId('compare').onclick=showPano
 }
 byId('describe').innerHTML+='<div><button id="near">從這裡步行</button>'+(looks[name]?'<button id="reverse">'+looks[name][0]+'</button>':'')+'</div>'
 if(b.detail)byId('inspect').onclick=()=>showSheet(b)
 info.scrollTop=0
 byId('near').onclick=()=>startWalk(name)
 if(looks[name]){
 let backSide=false
 byId('reverse').onclick=()=>{backSide=!backSide;useView(looks[name][backSide?2:1]);byId('reverse').textContent=backSide?(looks[name][3]||'正面') : looks[name][0]}
 }
 info.hidden=false
}
pick.onchange=()=>{pick.blur();if(solo&&pick.value&&sites.get(pick.value)?.detail){focusOn(pick.value);showSheet(sites.get(selected));return}if(mode==='walk'&&pick.value)startWalk(pick.value);else focusOn(pick.value)}
byId('back').onclick=byId('reset').onclick=full
byId('sky').onclick=()=>{pause();a=0;e=pi/2-.0001;if(!selected){dist=Math.max(980,1220*H/W);target.set(260,0,-54)}}
spin.onclick=()=>{if(aut)return pause();aut=true;spin.className='on';spin.textContent='暫停旋轉';e=Math.min(e,1.15)}
let withLevels=false
byId('levels').onclick=()=>{
 withLevels=!withLevels
 byId('levels').classList.toggle('on',withLevels)
 byId('levels').setAttribute('aria-pressed',String(withLevels))
 if(withLevels){marks.hidden=false;labels.classList.add('on')}
 for(let t of tags){
  t.tag.textContent=t.b.n
  if(withLevels&&t.b.f){
   let label=document.createElement('span')
   label.className='storeys'
   label.textContent=(t.b.l.includes('估')?'約':'')+t.b.f+'F'
   t.tag.append(label)
  }
 }
 dirty=true
}
labels.onclick=()=>{marks.hidden=!labels.classList.toggle('on');dirty=true}
byId('light').onclick=()=>setLight((phase+1)%3)
function scale(k){dist=Math.max(38,Math.min(fit()*1.65,dist*k));dirty=true}
byId('minus').onclick=()=>scale(1.25);byId('plus').onclick=()=>scale(.8)
function pan(dx,dy){
 let k=solo?solo.sizeX*dist/(100*W):dist*.555/H;dy/=Math.max(.32,sn(e))
 target.x-=k*(dx*cs(a)+dy*sn(a));target.z-=k*(-dx*sn(a)+dy*cs(a));dirty=true
}
el.onwheel=t=>{t.preventDefault();if(mode!=='orbit')return;let old=dist;scale(Math.exp(t.deltaY*.001));if(!selected)pan((t.clientX-W/2)*(1-old/dist),(t.clientY-H/2)*(1-old/dist))}
el.oncontextmenu=t=>t.preventDefault()
el.onpointerdown=t=>{if(mode==='fly')return;pause();el.setPointerCapture(t.pointerId);pointers.set(t.pointerId,t)}
el.onpointerup=el.onpointercancel=t=>pointers.delete(t.pointerId)
el.onpointermove=t=>{
 let old=pointers.get(t.pointerId);if(!old)return
 let q=[...pointers.values()].find(v=>v.pointerId!==t.pointerId)
 let dx=t.clientX-old.clientX,dy=t.clientY-old.clientY
 if(mode==='walk'){yaw-=dx*.004;tilt=Math.max(-1.39,Math.min(1.39,tilt+dy*.004));dirty=true}
 else if(q){let d=v=>Math.hypot(v.clientX-q.clientX,v.clientY-q.clientY);scale(d(old)/(d(t)||1));pan(dx/2,dy/2)}
 else if(t.buttons===2||t.shiftKey)pan(dx,dy)
 else{a-=dx*.006;e=Math.max(solo?0:.13,Math.min(pi/2-.0001,e+dy*.006));dirty=true}
 pointers.set(t.pointerId,t)
}
let last=0
function frame(time){
 requestAnimationFrame(frame)
 if(mode!=='orbit'){
 let dt=document.hidden?0:Math.min(mode==='fly'?1:.24,(time-last)/1000);last=time;travel(dt)
 if(dirty){renderer.render(s,cam);dirty=false}
 return
 }
 cam.fov=31
 if(aut)a+=Math.min(60,time-last)*.000115
 last=time;if(!dirty&&!aut)return
 dirty=false
 if(solo){drawSheet();return}
 cam.position.set(sn(a)*cs(e),sn(e),cs(a)*cs(e)).multiplyScalar(dist).add(target)
 cam.zoom=looks[selected]?Math.min(1,W/(H*1.32)):1
 if(!pano.hidden&&W>960){cam.zoom=Math.min(.81,W/H*.42);cam.setViewOffset(W,H,W*.23,0,W,H)}
 else if(!pano.hidden){cam.zoom=Math.min(.48,W/H*.74);cam.setViewOffset(W,H,0,-H*.14,W,H)}
 else if(selected&&W<780&&H>600){
 let usable=H-info.offsetHeight-215
 cam.zoom*=Math.max(.46,Math.min(.96,usable/W*1.04))
 cam.setViewOffset(W,H,0,H*.5-(96+usable*.5),W,H)
 }else if(selected&&W>=920){cam.setViewOffset(W,H,-Math.min(85,W*.064),0,W,H)}else if(cam.view?.enabled)cam.clearViewOffset()
 cam.near=Math.max(.7,dist*.024);cam.far=dist+1300;cam.updateProjectionMatrix();cam.lookAt(target);renderer.render(s,cam)
 byId('comp').style.transform='rotate('+(-a)+'rad)'
 if(marks.hidden)return
 let used=[],d=''
 for(let {tag,b,w} of tags){
 let v=new V(b.a[0],b.h+1,b.a[1]).project(cam),x=(v.x+1)*W/2,y=(1-v.y)*H/2
 tag.hidden=true
 if(!pano.hidden||selected&&W<780)continue
 if(v.z>1||v.z<0||x<0||x>W||y<0||y>H||selected&&selected!==b.n)continue
 if(withLevels&&!selected&&!b.f)continue; if(withLevels&&b.f)w+=b.l.includes("估")?47:36;let best=1e8,X,Y
 for(let j=-13;j<=13;j++)for(let i=-10;i<=10;i++){
 let u=x+i*13,t=y-15+j*24,cost=i*i*169+j*j*576
 if(cost>=best||u<w/2+6||u>W-w/2-6||t<21||t>H-101||t<112&&u<344||u>W-240&&t<80||selected&&u<288&&t<340&&!narrow())continue
 if(used.some(([l,h,r])=>Math.abs(t-h)<24&&Math.abs(l-u)<(w+r)/2+3))continue
 best=cost;X=u;Y=t
 }
 if(best===1e8||!selected&&!b.f&&best>(W>=1060?6100:1250))continue
 tag.hidden=false;used.push([X,Y,w]);tag.style.left=X+'px';tag.style.top=Y+'px'
 if(best)d+='M'+X+' '+Y+'L'+x+' '+y+'m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0'
 }
 path.setAttribute('d',d)
}
requestAnimationFrame(frame)
