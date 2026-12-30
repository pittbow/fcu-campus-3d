// 建築名稱標籤、360° 街景、單棟檢視（樓層剖面）　（原第三版第 1620–1718 行）
const byId=id=>document.getElementById(id),marks=byId('marks'),path=marks.querySelector('path'),pick=byId('pick'),info=byId('info'),labels=byId('labels'),spin=byId('spin')
const sites=new Map()
for(let b of B)if(!sites.has(b.n))sites.set(b.n,b)
for(let [n,x,y,h,id] of [['西門',9,73,14,0],['北門',170,-263,4,0],['南門',17,155,4,0],['東門',370,74,4,0],['大草坪',131,-94,0,117611285],['學思園',114,-219,0,283040781],['春雨塘',332,78,0,772937226],['綜合運動場',276,-156,0,402105184],['榕榕大道',96,70,0,405321663],['游泳池',317,-228,0,283040779],['網球場',214,-70,0,283040775],['籃球場',289,-70,0,283040774],['排球場',352,-70,0,283040773],['噴水池',105,-30,0,283040783]]){
 sites.set(n,{n,a:[x,y],h,id:id?'way/'+id:'',ref:n==='西門'?'https://commons.wikimedia.org/wiki/Category:Main_Campus_west_gate,_Feng_Chia_University':''})
}
let tags=[]
for(let [name,b] of sites){
 const tag=document.createElement('button');tag.textContent=name;tag.onclick=()=>focusOn(name)
 tag.className=['人言大樓','圖書館','西門','共善樓','學思樓','體育館','商學大樓'].includes(name)?'key':''
 marks.append(tag);tags.push({tag,b,w:tag.offsetWidth});pick.add(new Option(name,name))
}
let W,H,a,e,dist,target=new V(),aut=false,dirty=true,selected='',evening=false,pointers=new Map()
const narrow=()=>W<780
function fit(){return Math.max(1250,1500*H/W)}
function pause(){aut=false;spin.textContent='自動旋轉';spin.className='';dirty=true}
const pano=byId('pano')
const views={
'共善樓':['2025.02','!4v1797139933843!6m8!1m7!1sCAoSHENJQUJJaEFEeWNLenpqYUNYV2ZFWjBZQUNoT0o.!2m2!1d24.17912452965856!2d120.650194851257!3f90!4f0.8539431267644915!5f0.7820865974627469','CIABIhADycKzzjaCXWfEZ0YAChOJ',90],
'人言大樓':['2020.11','!4v1797139977219!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJREswUEg2eHdF!2m2!1d24.17935401330815!2d120.6486428703804!3f0!4f0!5f0.4000000000000002','CIHM0ogKEICAgIDK0PH6xwE',0],
'圖書館':['2010.11','!4v1797140011184!6m8!1m7!1sHM4UHum51TjWtl42Go9hxA!2m2!1d24.17884238380736!2d120.6483975742066!3f90!4f0!5f0.7820865974627469','HM4UHum51TjWtl42Go9hxA',90]}
views['工學館']=[...views['人言大樓']];views['工學館'][1]=views['工學館'][1].replace('!3f0!','!3f281.6!');views['工學館'][3]=281.6
views['丘逢甲紀念館']=[...views['圖書館']];views['丘逢甲紀念館'][1]=views['丘逢甲紀念館'][1].replace('!3f90!','!3f180!');views['丘逢甲紀念館'][3]=180
function hidePano(){if(!pano.hidden&&selected)info.hidden=false;pano.hidden=true;pano.querySelector('iframe')?.remove();dirty=true}
byId('exitP').onclick=hidePano
function showPano(){
 if(!pano.hidden)return hidePano()
 if(solo||looks[selected])focusOn(selected)
 pause();let data=views[selected];byId('pTitle').textContent=selected+' · Google Maps '+data[0]
 let fr=document.createElement('iframe');fr.title=selected+' 環景';fr.allowFullscreen=true;fr.referrerPolicy='strict-origin-when-cross-origin'
 fr.src='https://www.google.com/maps/embed?pb='+data[1];pano.append(fr);pano.hidden=false;info.hidden=true
}
let solo=null
const sheet=document.getElementById('sheet'),elevCam=new T.OrthographicCamera()
const directions={'土木水利館':0,'丘逢甲紀念館':pi-.024,'科學與航太館':pi-.032,'圖書館':-pi/2,'行政大樓':pi-.024,'行政二館':pi-.02,'體育館':-.026,'共善樓':.09,'商學大樓':pi-.048,'體育場看台':pi,'文華創意中心':-pi/2-.034,'建築館':pi/2,'育樂館':pi/2-.04,'車庫':pi,'校警隊':pi,'西門警衛室':-pi/2}
function leaveSheet(){
 if(!solo)return
 solo.stage.children.forEach(m=>{if(m.isInstancedMesh)m.dispose()})
 solo=null;sheet.hidden=true;sheet.replaceChildren();delete document.body.dataset.solo
}
function showSheet(b){
 if(solo){focusOn(b.n);return}
 pause()
 let stage=new T.Scene(),hemi=ambient.clone(),skyLight=sun.clone()
 skyLight.castShadow=false
 stage.add(hemi,skyLight)
 for(let child of s.children){
  if(child.userData.house===b.n)stage.add(child.clone())
  if(!child.userData.bin)continue
  let chosen=batches[child.userData.bin].filter(v=>v[2]===b.n)
  if(!chosen.length)continue
  let parts=new T.InstancedMesh(child.geometry,child.material,chosen.length)
  chosen.forEach(([matrix,col],i)=>{parts.setMatrixAt(i,matrix);parts.setColorAt(i,col)})
  stage.add(parts)
 }
 let box=new T.Box3().setFromObject(stage),dim=box.getSize(new V())
 if(box.isEmpty())return
 a=directions[b.n]??-.018;e=b.s==='kuma'||b.s==='stand'?.35:.009
 target.copy(box.getCenter(new V()))
 let rows=b.s==='kuma'||!b.f?0:b.f
 let stops=Array.from({length:rows+1},(_,i)=>i*b.h/Math.max(1,rows))
 if(b.n==='人言大樓')stops=[0,3.5,...Array.from({length:10},(_,i)=>7.25+i*3.13),39.6]
 const labels=[]
 if(rows)for(let i=0;i<rows;i++){
  let tag=document.createElement('div')
  tag.className='rung';tag.innerHTML='<b>'+(i+1)+'F</b>'
  sheet.append(tag);labels.push(tag)
 }
 let sizeX=Math.abs(dim.x*cs(a))+Math.abs(dim.z*sn(a))
 solo={stage,hemi,skyLight,dim,labels,stops,sizeX}
 dist=100;dirty=true;sheet.hidden=false;document.body.dataset.solo='1'
 document.getElementById('inspect').textContent='回到校園'
 byId('hint').textContent='拖曳旋轉 · 滾輪縮放 · Esc 返回'
}
function drawSheet(){
 const {stage,hemi,skyLight,dim,labels,stops,sizeX}=solo
 const compact=W<780&&H>600,shift=compact?0:Math.min(275,W*.34)
 const up=compact?103:93,bottom=compact?H-info.offsetHeight-137:H-99
 const width=W-shift-82,height=Math.max(115,bottom-up),centerX=shift+width/2+53,centerY=up+height/2
 const pixels=Math.max(.2,Math.min(width/(sizeX*1.16),height/(dim.y*1.18)))*100/dist
 const c=elevCam
 c.left=-centerX/pixels;c.right=(W-centerX)/pixels;c.top=centerY/pixels;c.bottom=(centerY-H)/pixels
 c.near=.1;c.far=1200;c.updateProjectionMatrix()
 c.position.set(sn(a)*cs(e),sn(e),cs(a)*cs(e)).multiplyScalar(500).add(target)
 c.lookAt(target)
 hemi.intensity=ambient.intensity*1.08;hemi.color.copy(ambient.color)
 skyLight.position.copy(sun.position).sub(sun.target.position)
 skyLight.intensity=sun.intensity;skyLight.color.copy(sun.color)
 renderer.render(stage,c)
 let y=z=>centerY-(z-target.y)*pixels*cs(e)
 sheet.style.left=(shift+12)+'px';sheet.style.right='18px'
 labels.forEach((tag,i)=>{
  let h=y(stops[i])-y(stops[i+1])
  tag.querySelector("b").style.fontSize=Math.min(12,Math.max(8,h*.65))+"px";tag.style.top=y(stops[i+1])+'px';tag.style.height=h+'px'
  tag.hidden=e>.21||h<9||y(stops[i])>bottom+23||y(stops[i+1])<up-26
 })
 byId('comp').style.transform='rotate('+(-a)+'rad)'
}

