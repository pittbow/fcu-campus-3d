// 逐棟建築、校門、樹、路燈、日夜光線、周邊城市、各館細部　（原第三版第 591–1619 行）
const windows=['425966','374e56','516b73','2d424c','6b8186','384c53','314756']
for(let b of B){
 const {p,holes,c,h,f,s:style,n}=b
 owner=n
 if(style==='kuma'||n==='西門警衛室')continue
 if(n==='第一招待所'){heritageHouse(b);continue}
 if(style==='stand'){stadium(b);continue}
 if(style==='pagoda'){pavilion(b);continue}
 const fl=h/f,bal=style==='balcony',glass=style==='lib'||style==='shop',sport=style==='sport'||style==='gym'
 if(n==='忠勤樓')buildCourt(b);else prism(b,.01,h,c)
 prism(b,h,.22,sport?'a5acad':'aba99f')
 for(let ring of [p,...holes.slice().map(x=>[...x].reverse())])edges(ring,(put,L,a,x,y)=>{
 const rhythm={'商學大樓':3.18,'資訊電機館':3.76,'理學大樓':3.37,'忠勤樓':3.04,'土木水利館':4.22,'工學館':4.48,'語文大樓':3.24,'科學與航太館':5.35,'行政二館':3.94,'學思樓':3.72,'體育館':5.2,'育樂館':4.6,'人文社會館':3.25,'建築館':3.96,'電子通訊館':3.03,'行政大樓':3.57,'第一招待所':3.02}
 let count=Math.max(1,Math.round(L/(rhythm[n]||(glass?2.7:4.15)))),w=L/count
 put(L/2,0,h+.2,L+.15,.36,.72,'dad8ce')
 put(L/2,.12,h-.36,L+.28,.6,.49,sport?'868f92':'dcdad0')
 if(n==='忠勤樓'&&((y>49&&L>60)||(ring!==p&&y>38&&L>30)))return
 if(n==='工學館'&&ring===p&&L>20){engineering(put,L,h,f);return}
 if(profiles[n]){elevation(b,put,L,a,x,y,ring===p);return}
 if(L<2.1||style==='pagoda'||style==='ren')return
 for(let floor=0;floor<f;floor++){
 let z=floor*fl,wh=fl*(glass?.85:bal?.68:sport?.33:.51)
 if(n==='資訊電機館'||n==='理學大樓')put(L/2,.22,z+fl*.24,L,.44,fl*.18,n==='資訊電機館'?'c6a06a':'c5ae92')
 if(n==='工學館'&&floor>0)put(L/2,.3,z+fl*.85,L,.67,.2,'b2ab9c')
 if(n==='行政大樓'&&floor===0)put(L/2,.74,z+fl-.12,L,1.6,.22,'d4cdc0')
 if(!sport)put(L/2,.2,z+.12,L+.15,bal?2.9:.49,.24,bal?'bbb9b3':'d5cdbf')
 if(bal){put(L/2,1.23,z+.91,L,.12,.12,'42433f');put(L/2,1.2,z+.28,L,.13,.53,'797b78')}
 if(style==='mem'&&floor===3)put(L/2,.35,z-.3,L,1.1,.87,'a8a69f')
 for(let i=0;i<count;i++){
 let t=w*(i+.5),ww=w*(glass?.96:style==='ren'?.62:bal?.86:.74)
 let bottom=z+(fl-wh)*.47
 let tone=windows[Math.floor(R()*windows.length)]
 put(t,.052,bottom,ww,.12,wh,tone,'glass')
 put(t,.13,bottom+.02,ww,.3,.105,'d5d3c7')
 put(t,.15,bottom+wh,ww+.08,.4,.118,style==='ren'?'744137':'dedbd2')
 put(t,.124,bottom,.08,.14,wh,'acaea9')
 put(t,.135,bottom+wh*.72,ww,.08,.075,'b5b4ae')
 if(n==='學思樓'&&i%2===0)put(t,.98,z+.24,.14,.18,.79,'5a5956')
 if(n==='忠勤樓'||n==='科學與航太館')put(t,.23,bottom+wh*.42,ww,.24,.12,'ddd9ce')
 if(floor===0&&!bal)put(t-w/2,.16,.04,glass?.18:.36,bal?1.95:.49,h,glass?'829194':style==='ren'?c:'d1cbbf')
 if(!glass&&R()<.22&&floor>0&&style!=='ren'&&style!=='mem'&&style!=='balcony')put(t+ww*.22,.33,bottom-.51,.88,.57,.51,'c6c5bd')
 }
 }
 })
 if(sport)sportCover(b)
 else roofPlant(b)
}
owner='人言大樓'
// South elevation and recessed entrance
block(223,-15.6,0,56.6,2.3,39.6,'994e39')
const pane='9dabb0',sand='c9b79a'
for(let sign of [-1,1]){
 let x=223+sign*25.2
 block(x,-22,0,6.9,18,33.5,sand)
 for(let i=-1.5;i<2;i++)glassBox(x+i*1.37,-12.88,4,1.02,.18,29,'65727a')
 for(let k=0;k<9;k++)block(x,-12.72,5+k*3.28,5.22,.12,.13,'b5b7b5')
 for(let i=-2;i<=2;i++)for(let j=0;j<10;j++){
 let t=223+sign*16.6+i*1.91,z=7.8+j*3.13
 glassBox(t,-14.34,z,1.33,.26,1.94,'7c909a')
 block(t,-14.13,z+1.16,1.39,.12,.09,'dacbbb')
 block(t,-14.13,z+1.99,1.49,.41,.14,'753d30')
 block(t,-14.11,z,.065,.14,1.9,'bdb5ae')
 }
 for(let j=0;j<10;j++)for(let t of [0,.34])block(223+sign*16.6,-14.24,7.1+j*3.13+t,10,.2,.074,'d89c80')
}
block(223,-14.2,0,22.9,1.23,38.8,sand)
for(let i=0;i<12;i++){
 let x=223+(i-5.5)*1.83
 glassBox(x,-13.51,7.3,1.39,.24,23,'8c9ea6')
 for(let k=1;k<8;k++)block(x,-13.34,7.3+2.86*k,1.42,.12,.105,'c0c1bd')
}
for(let i=-2.5;i<3;i++)for(let z of [31.1,34.75]){
 glassBox(223+i*3.68,-13.51,z,3.1,.28,2.92,'9eacb2')
 for(let u of [-.55,.55])block(223+i*3.68+u,-13.32,z,.085,.13,2.92,'d6d2c4')
 block(223+i*3.68,-13.3,z+1.46,3.1,.12,.087,'d2d0c6')
}
block(223,-18,37.6,8,9.8,6.7,sand)
for(let x of [221.2,224.8])block(x,-13.04,38.2,3.1,.24,3.25,pane)
for(let x of [-3,0,3])block(223+x,-12.95,42,x?1:3.8,.24,1.48,'423531')
for(let z of [-13.09,-22.91])panel([[219,44.3,z],[227,44.3,z],[223,47.8,z]],'ccb392')
for(let d of [-1,1])block(223+d*2,-18,45.83,5.6,10.4,.34,'784d3b',0,-d*.69)
block(223,-13,0,40,1,7.3,'71504a')
block(223,-13.0,7.25,9.1,.67,8.8,'76503e')
glassBox(223,-12.6,7.5,7.6,.22,7.46,'88a6ac')
for(let i=-2;i<=2;i++)block(223+1.53*i,-12.45,7.5,.11,.12,7.47,'cad2cc')
block(223,-12.39,11.1,7.7,.1,.17,'b5c6c9')
for(let i=-2;i<=2;i++)block(223+1.38*i,-12.05,.49,.087,.17,6.46,'c9c8b8')
glassBox(223,-12.16,.51,5.64,.16,5.99,'4f6664')
block(223,-11.99,3.72,5.67,.13,.14,'d2cabb')
for(let j=-5;j<=5;j++){
 glassBox(223+j*3.52,-12.4,.55,3.08,.22,6.33,'3f5454')
 block(223+j*3.52,-12.22,3.5,3.08,.15,.13,'d3d0c5')
}
block(223,-11,7.1,24,6,.45,'c6c2b7')
for(let x of [211.3,234.7])block(x,-10.85,0,.62,6,7.3,'d8d4cb')
for(let j=0;j<4;j++)block(223,-6.5-j*.52,0,12,.6,.15*(j+1),'c1b4a1')
owner=''
for(let dir of [-1,1]){
 let x=223+dir*18
 block(x,13,0,1.48,36,.48,'a2785c')
 block(x,13,.48,1.35,35.8,.31,'758345')
 for(let i=0;i<5;i++)for(let j=0;j<2;j++){
 let X=223+dir*(10+3.8*j),y=-3+i*5
 batch('bark',X,y,0,1.55,1.55,.78,'b5aa93')
 batch('leaf',X,y,.72,1.3,1.3,.76,'536937')
 }
}
block(224,38,0,12,3.3,1.1,'636456')
owner='工學館'
for(let i=0;i<13;i++)block(187.2-i*.014,33+i*.31,4,.58,.12,10.9,'e3dfcf')
owner=''
// West gate and school lettering

const stele=new T.CylinderGeometry(1.12,2.02,14,4);stele.rotateY(pi/4);mesh(stele,mat('c3a28a')).position.set(9.41,7,72.77)
function inscription(text,x,z,y,w,h,vertical=false,turn=0,color='#392819'){
 let a=document.createElement('canvas');a.width=vertical?128:1024;a.height=vertical?1024:160
 let k=a.getContext('2d');k.font='bold 103px DFKai-SB,serif';k.textAlign='center';k.fillStyle=color
 if(vertical)[...text].forEach((t,i)=>k.fillText(t,64,173+i*225));else k.fillText(text,512,116)
 let m=new T.CanvasTexture(a);m.colorSpace=T.SRGBColorSpace
 let o=mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:m,transparent:true,alphaTest:.35}));o.position.set(x,z,y);o.rotation.y=vertical?-pi/2:turn;if(vertical)o.rotateX(-Math.atan(.9/14/Math.SQRT2))
}
inscription('逢甲大學',8.326,8,72.77,1.36,9.1,true)
inscription('人 言 大 樓',224,.69,39.68,7,.95)
for(let i=0;i<3;i++)for(let j=0;j<2;j++)for(let sign of [-1,1]){
 let x=257+i*30+sign*13,y=-78+j*15.2
 block(x+sign*1.6,y,0,.17,.17,3.51,'bdc1be')
 block(x,y,3.02,.13,1.85,1.11,'eae6d7')
 block(x+sign*.8,y,3.32,1.6,.11,.12,'aaaeaa')
 block(x-sign*.28,y,3.05,.54,.47,.07,'be5034')
}
for(let x of [226,326])for(let j of [-1,1])block(x,-156+j*3.6,0,.13,.14,2.5,'faf8ee')
for(let x of [226,326])block(x,-156,2.5,.14,7.3,.14,'faf8ee')
for(let i=0;i<4;i++)for(let j=0;j<2;j++){
 let x=200+i*50,y=-156+(j-.5)*92
 batch('bark',x,y,0,.32,.32,16,'838585')
 block(x,y,16,3.4,.61,.89,'cccabe')
}
for(let [x,y,w,d] of [[166,-263,5,3],[370,74,4,6],[17,154,4,4]]){
 block(x,y,0,w,d,3.3,'a79787');block(x,y,3.3,w+2,d+2,.32,'d2c8b7');block(x,y,1,w+.1,d+.1,1.75,'425861')}
for(let [x,y,r] of trees){
 if(Math.hypot(x-217,y-92)<10)continue;let h=r*(1.62+R()*.75)
 batch('bark',x,y,0,r*.15,r*.15,h*.87,'57483b')
 for(let t=0;t<3;t++){
 let a=t*2.09+x
 batch('bark',x+cs(a)*r*.23,y+sn(a)*r*.23,h*.33,r*.066,r*.066,h*.54,'625540',a,-.46)
}
let c=['365932','557939','50743c','2f583c','577132','436538','73833b'][Math.floor(R()*7)]
 for(let j=0;j<19;j++){
 let a=j*2.4,v=Math.sqrt(j/19)*r*.81,size=r*(.43+R()*.51)
 batch('leaf',x+cs(a)*v,y+sn(a)*v,h+r*.28-v*.76-size/2,size,size*.94,size*(.72+R()*.4),j<3&&R()<.4?'749046':c,a,R(),R())
 }
}
for(let [x,y,cols,rows] of [[410,-251,24,5],[18,121,25,2]]){
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)if(R()>.32){
 let X=x+i*2.8,Y=y+j*10
 block(X,Y,.22,1.78,4.18,.84,['cececb','57585d','a7a6a4','e8e5db','33404b','866054'][Math.floor(R()*6)])
 block(X,Y,1.06,1.6,2.55,.44,'45545c');block(X,Y,1.5,1.5,1.8,.07,'b3b4b3')
 }}
for(let i=0;i<14;i++){
 let x=21+i*11;block(x,80,0,.12,.12,4,'3c4948');block(x,80,4,.35,.35,.54,'fff7d6')
}
owner='人言大樓'
// The north side is seen across the courts. Narrow stair windows flank the recessed glazing.
for(let side of [-1,1]){
 const x=223+side*25.25
 block(x,-30.6,0,7.65,20,40.1,'c9b495')
 block(x,-35.8,39.8,6.75,8.1,1.42,'c9b495')
 for(let i=0;i<11;i++)for(let j=-1;j<=1;j++){
  glassBox(x+1.34*j,-40.69,2.6+3.33*i,1.05,.18,.67,'485362')
  block(x+1.34*j,-40.8,2.53+3.33*i,1.12,.19,.09,'b5ae9b')
 }
 const end=223+29.14*side
 block(end,-26,0,.34,11.9,40.1,'d3bea0')
 block(end+side*.22,-26,0,.36,6.5,34.8,'a05945')
 for(let j of [-1,1]){
  glassBox(end+side*.44,-26+1.09*j,1.9,.24,1.86,32.3,'637987')
  glassBox(end+side*.35,-26+1.09*j,35.2,.18,1.82,4.35,'738797')
 }
 for(let j=0;j<27;j++)block(end+side*.57,-26,2.5+j*1.18,.12,4.28,.065,'b3aca0')
 for(let i=0;i<10;i++)for(let j of [-1,0,1])glassBox(end,-37+j*1.3,2.9+3.44*i,.18,1.09,.7,'5c686f')
}
block(223,-39.63,0,43.35,1.27,39.81,'995242')
for(let j=0;j<12;j++){
 let z=1+j*3.17
 for(let k of [-1,1])for(let i=0;i<10;i++){
  let x=223+(3.95+i*1.77)*k
  if(j<7&&i<6)continue
  glassBox(x,-40.35,z,1.24,.19,1.85,'5d6d7a')
  block(x,-40.53,z+1.12,1.26,.1,.072,'c5b7a4')
  block(x,-40.49,z+1.86,1.46,.39,.12,'8a4d3a')
 }
 block(223,-40.39,z-.42,42.8,.25,.15,'c18571')
}
for(let k of [-1,1]){
 let x=223+k*8.6
 glassBox(x,-40.59,.25,10.3,.26,22.5,'81949a')
 for(let i=-3;i<=3;i++)block(x+i*1.61,-40.81,.22,.135,.24,22.7,'b5aca1')
 for(let i=1;i<=8;i++)block(x,-40.8,i*2.8,10.4,.22,.12,'c4b5a1')
}
block(223,-40.47,0,6.7,1.47,41.05,'cfbda2')
panel([[219.65,41.05,-41.22],[226.35,41.05,-41.22],[223,43.8,-41.22]],'cfbda2')
for(let i=-1.5;i<2;i++)glassBox(223+1.47*i,-41.27,3.6,.83,.22,25.8,'475763')
for(let i=0;i<4;i++)block(223,-41.43,22+i*2.1,6.45,.25,.22,'ae9979')
block(223,-41.7,4.27,14,3.52,.43,'a49c89')
for(let i of [-1,1])block(223+i*6.67,-43,0,.41,.4,4.4,'b6a68f')
// Window reveals, rails and entrance lighting
for(let k of [-1,1]){
 for(let i=0;i<10;i++)for(let j=-2;j<=2;j++){
 let x=223+k*16.6+j*1.91,z=7.8+3.13*i
 for(let q of [-1,1])block(x+q*.735,-14.27,z,.135,.5,1.96,'a35b48')
 block(x,-14.14,z-.057,1.48,.44,.12,'c0826a')
 }
 for(let j=0;j<8;j++)block(223+k*16.65+(j-3.5)*1.24,-13.3,7.67,.045,.045,.91,'565154')
 block(223+k*16.65,-13.3,8.59,10,.07,.055,'857867')
 for(let j=0;j<32;j++){
 let x=223+k*18.0,y=-4+j*1.09
 batch('leaf',x,y,.6,1.4,1.27,.67,'678237',j)
 batch('leaf',x+.2*cs(j),y,.99,.44,.58,.32,j%2?'bd7185':'edd291',j)
 }
}
for(let j=0;j<9;j++)batch('bulb',213+j*2.5,-8.28,7.01,.36,.36,.1,'fff0c4')
for(let j=0;j<22;j++)block(223,-14.02,7.45+j*1.45,21.9,.09,.036,'d9cbb7')
owner=''
// Trellis along the edge of the plaza
for(let side of [-1,1]){
 let x=223+side*22
 for(let j=0;j<7;j++)for(let k of [-1,1])block(x+k*1.59,1+j*4,0,.24,.25,3.32,'805038')
 for(let k of [-1,1]){block(x+k*1.59,13,3.28,.29,25.9,.32,'805038');block(x+k*1.59,13,.05,.38,24,.44,'ad795e')}
 for(let j=0;j<30;j++)block(x,.08+j*.89,3.55,4.29,.17,.2,'955938')
}

// West gate fountain and low planting along the avenue
for(let i=0;i<2;i++){
 let y=61+i*21.1
 for(let j=0;j<45;j++){
 let x=38+2.75*j
 if((x>82&&x<99)||(x>44&&x<60))continue
 batch('leaf',x,y-.031*(x-38),.05,2.86,1.31,.73,j%2?'526e35':'536b3b',j)
 }
}
for(let i=0;i<22;i++){
 let y=64.5+i*.7
 block(26.7,y,.02,.46,.76,.35,'b4b3a5')
 block(33,y,.02,.46,.76,.35,'b4b3a5')
}
for(let i=0;i<6;i++){
 let y=64.9+i*2.69
 block(29.6,y,.08,5.75,.43,.12,'658b91')
}
// Court perimeter mesh
for(let i=0;i<33;i++)block(241+4*i,-52.2,0,.083,.1,4.3,'305751')
for(let i=0;i<14;i++)block(305,-52.2,.26+i*.31,128,.035,.024,'687972')
for(let j=0;j<8;j++){
 let x=243+j*16.7
 batch('bark',x,-52.7,0,.21,.21,9,'939896')
 for(let k of [-1,1])batch('bulb',x+k*.4,-52.7,8.9,.63,.38,.4,'fbf1d7')
}
// Campus light fittings and illumination pools
const lightSites=[]
for(let [x,y,X,Y,n] of [[22,81,160,76,12],[89,54,83,-133,14],[192,53,188,-99,11],[207,53,363,50,10],[374,69,372,-115,14],[81,-195,159,-196,6],[209,57,210,118,5],[203,30,203,-8,4],[243,30,243,-8,4],[260,-12,357,-14,7],[283,62,286,120,6],[281,-205,362,-206,6]]){
 for(let i=0;i<n;i++){
 const t=i/(n-1),X0=x+t*(X-x),Y0=y+t*(Y-y)
 if(Y0<80||X0>160)batch('bark',X0,Y0,.04,.122,.122,3.92,'444846')
 batch('bulb',X0,Y0,3.94,.46,.46,.32,'fff2da')
 block(X0,Y0,4.25,.62,.62,.09,'515455')
 lightSites.push([X0,Y0])
 }}

const nightMix={value:0}
const cycle=['日間','夕照','夜景']
let phase=0
const glowCanvas=document.createElement('canvas')
glowCanvas.width=glowCanvas.height=128
let gc=glowCanvas.getContext('2d'),grad=gc.createRadialGradient(64,64,0,64,64,64)
for(let [at,alpha] of [[0,1],[.25,.72],[.6,.24],[1,0]])grad.addColorStop(at,'rgba(255,201,124,'+alpha+')')
gc.fillStyle=grad;gc.fillRect(0,0,128,128)
let lampMaterial=new T.MeshBasicMaterial({map:new T.CanvasTexture(glowCanvas),transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false})
let pools=new T.InstancedMesh(new T.PlaneGeometry(10.8,10.8),lampMaterial,lightSites.length)
lightSites.forEach(([x,y],i)=>{let mx=new T.Matrix4().makeRotationX(-pi/2);mx.setPosition(x,.045,y);pools.setMatrixAt(i,mx)})
s.add(pools)
const atmosphere=new T.Mesh(new T.SphereGeometry(680,32,18),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,
 uniforms:{horizon:{value:new T.Color(0xe5eee9)},zenith:{value:new T.Color(0x539dd9)},direction:{value:new V()},star:{value:0}},
 vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 ray;uniform vec3 horizon,zenith,direction;uniform float star;
 void main(){vec3 r=normalize(ray);float t=pow(max(0.,r.y),.56);
 vec3 c=mix(horizon,zenith,t);float d=max(0.,dot(r,direction));
 c+=vec3(1.,.74,.38)*(pow(d,65.)*.48+pow(d,2600.))*(1.-star);
 float hash=fract(sin(dot(floor(r.xy*700.),vec2(23.8,61.65)))*3564.12);
 c+=vec3(step(.9991,hash)*star*max(0.,r.y));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`
}))
s.add(atmosphere);atmosphere.visible=false
const contextGroup=new T.Group()
s.add(contextGroup);contextGroup.visible=false
for(let [id,points,levels] of cityFootprints){
 const shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x,-y)))
 const g=new T.ExtrudeGeometry(shape,{depth:levels*3.26+.4,bevelEnabled:false})
 g.rotateX(-pi/2)
 const color=['c8c3ba','a9adae','acaaa1','9e9893'][Number(id)%4]
 const m=new T.MeshStandardMaterial({color:'#'+color})
 m.onBeforeCompile=sh=>{
 sh.vertexShader='varying vec3 localP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalP=position;')
 sh.fragmentShader='varying vec3 localP;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 if(abs(dFdx(localP.y))+abs(dFdy(localP.y))>.0001){
 vec2 cell=fract(vec2((localP.x+localP.z)/3.7,localP.y/3.26));
 if(cell.x>.2&&cell.x<.84&&cell.y>.32&&cell.y<.79)diffuseColor.rgb*=vec3(.31,.39,.44);
 if(cell.y<.06)diffuseColor.rgb*=.69;
 }`)
 }
 const o=new T.Mesh(g,m);o.position.y=-.35;contextGroup.add(o)
}
const farGround=new T.Mesh(new T.PlaneGeometry(1600,1600),new T.MeshStandardMaterial({color:0x8e9781}))
farGround.position.set(260,-.33,-55);farGround.rotation.x=-pi/2;s.add(farGround);farGround.visible=false
const haze=new T.FogExp2(0xdce4e5,.0027)
function setLight(n){
 phase=n;let isNight=n===2
 nightMix.value=[0,.16,.77][n];lampMaterial.opacity=[0,.13,.56][n]
 sun.position.set(...[[-70,495,224],[-310,220,-45],[494,436,-368]][n])
 sun.color.set([0xffefdc,0xffa660,0xaec6ff][n]);sun.intensity=[2.19,2.06,.34][n]
 ambient.intensity=[1.53,1.02,.26][n];ambient.color.set([0xfffaff,0xffe2da,0xa9c8ff][n])
 const uniforms=atmosphere.material.uniforms
 uniforms.direction.value.copy(sun.position).sub(sun.target.position).normalize()
 uniforms.horizon.value.set([0xe8f3ff,0xffcb9a,0x26314c][n])
 uniforms.zenith.value.set([0x398dd1,0x746e9b,0x080f22][n])
 uniforms.star.value=isNight?1:0
 haze.color.copy(uniforms.horizon.value)
 document.body.dataset.phase=n
 byId('light').textContent='光線 · '+cycle[n]
 byId('light').title='切換至'+cycle[(n+1)%3]
 renderer.shadowMap.needsUpdate=true;dirty=true
}

owner='圖書館'
// Library. The floor under each light well is indicative.
for(let [x,y,w,d] of wells){
 block(x+w/2,y+d/2,0,w,d,10,'777868')
 block(x+w/2,y+d/2,10,w-.56,d-.56,.18,'586d38')
 for(let k=0;k<4;k++){
  let u=x+w*(.35+.14*k),v=y+d*(.4+.1*(k%3))
  batch('bark',u,v,10,.29,.29,3.4,'5a493a')
  for(let j=0;j<9;j++)batch('leaf',u+cs(j)*.61,v+sn(j)*.62,11.6+.8*sn(j*3+k),2.15,2,2.35,j%3?'637c36':'91a34a',j)
 }
}
for(let x of [230,238,247]){
 block(x,69,19.83,7,5.8,1.78,'b4b4ac')
 block(x,69,21.6,7.1,6,.27,'d4d2c9')
 for(let j=-2;j<=2;j++)block(x+j*1.15,72,20.15,.82,.15,.82,'636c6b')
}
for(let j=0;j<5;j++){
 block(268+j*1.2,77,19.84,.96,14,.37,'bcbfbd')
 block(268+j*1.2,109,19.84,.96,14,.37,'bcbfbd')
}
block(222.6,92,18.58,6.3,56.4,.72,'d8d5cc')
block(219.4,92,19.14,.22,56.4,.37,'f0efea')
for(let y=64;y<=120;y+=2.8){
 block(219.42,y,19.45,.067,.072,.89,'687478')
 block(221.23,y,18.22,4.28,.18,.4,'b8afa2')
}
for(let z of [19.85,20.3])block(219.4,92,z,.067,56,.069,'677574')
block(225.6,92,19.3,8.1,25.45,4.27,'c5bfb5')
for(let j=-8;j<=8;j++)block(221.52,92+j*1.45,19.35,.063,.047,4.19,'8c8783')
for(let j=-2;j<=2;j++)block(221.86,92+j*3.88,1.85,.63,.41,16.77,'cdc9bd')
for(let side of [-1,1]){
 block(222.48,92+side*10.54,0,2.52,4.3,18.59,'cec5bb')
 for(let i=0;i<14;i++)block(221.21,92+side*10.54,1.05+i*1.27,.031,4.26,.032,'958e87')
 for(let i=0;i<5;i++){
  let y=92+side*(14.1+i*2.95)
  block(222.54,y,0,1.68,.32,18.59,'737c7b')
  for(let z of [4.1,8.8,13.6,17.3])block(222.52,y,z,1.45,3.03,.32,'718286')
 }
 block(220.83,92+side*18.5,0,1.95,13.91,.71,'918c7d')
 for(let j=0;j<16;j++)batch('leaf',220.79,92+side*(12+j*.86),.51,1.71,1.68,1.37,'4c692f',j)
}
for(let j=0;j<11;j++){
 block(216.36+j*.405,92,0,.419,14.62,.17*(j+1),'a49f97')
 block(216.2+j*.405,92,.17*(j+1),.08,14.58,.019,'ded6c8')
}
block(222.32,92,0,3.5,15.8,1.87,'aea99d')
for(let y of [84.5,88.28,95.72,99.5]){
 for(let j=0;j<=4;j++)block(216.37+j*1.04,y,.16+j*.425,.065,.065,1.04,'656d6c')
 block(218.45,y,1.98,4.71,.08,.088,'586061',0,.4)
 block(221.83,y,2.86,2.63,.08,.088,'586061')
}
for(let j=0;j<10;j++){
 let y=85.34+j*1.48
 glassBox(222.28,y,1.88,.26,1.41,3.58,'1e353b')
 for(let z of [2.08,3.3,4.79,5.36])block(222.06,y,z,.18,1.47,.084,'849397')
 block(222.04,y-.7,1.88,.16,.079,3.59,'909b9c')
 if(j>1&&j<8)block(221.88,y+(j%2?-.47:.47),2.58,.08,.06,.63,'cfc9b0')
}
// Folded steel awning with continuous eaves and paired trusses.
let folds=[6.65,7.45,6.91,7.19,6.47]
for(let j=0;j<4;j++){
 let y=86+4*j,h=(folds[j]+folds[j+1])/2,roll=-Math.atan2(folds[j+1]-folds[j],4)
 block(219.6,y,h,8.4,4.12,.15,'65757f',0,0,roll)
 block(215.4,y,h-.16,.2,4.13,.28,'394852',0,0,roll)
 for(let i=-2;i<2;i++)block(219.6,y+i,h-i*Math.tan(roll)-.21,8.44,.117,.23,'434e57')
 for(let x of [216,218,220])block(x,y,h-.21,.093,4.12,.17,'465259',0,0,roll)
 batch('bulb',218.7,y,h-.26,1.1,.12,.063,'ffecc5')
}
for(let y of [84.25,88.17,95.83,99.75])block(219.32,y,5.42,7.75,.165,.19,'50585b',0,-.31)
owner=''
// West gate. Course lines follow the taper, and the letters sit on the face.
const radiusAt=h=>(2.02-.9*h/14)/Math.SQRT2
for(let j=1;j<22;j++){
 let z=j*14/22,r=radiusAt(z)
 block(9.41,72.77,z,2*r+.017,2*r+.017,.024,'8e7060')
}
block(9.41,72.77,0,3.6,3.47,.48,'aa8873')
block(9.41,72.77,.48,3.23,3.25,.21,'d3b399')
block(9.41,72.77,13.98,1.72,1.72,.145,'a58973')
for(let i=0;i<7;i++){
 block(9.3,70.7-i,0,1.62,1.05,1.42,'ba9d87')
 block(9.3,70.7-i,1.42,1.82,1.07,.18,'ceaf96')
}
owner='西門警衛室'
const booth=B.find(b=>b.n==='西門警衛室')
prism(booth,.01,3.87,'b09683')
edges(booth.p,(put,L)=>{
 let n=Math.ceil(L/1.37)
 put(L*.5,.062,1.04,L-.45,.19,2.09,'35494b','glass')
 put(L*.5,.137,.96,L,.31,.13,'ddcab3')
 for(let j=0;j<=n;j++)put(L*j/n,.147,1.01,.105,.17,2.22,'938375')
 for(let j of [0,L])put(j,.083,0,.38,.47,3.79,'bea58f')
})
for(let x of [5.26,9.62,13.9])block(x,81.91,0,.47,.49,4.09,'b29280')
block(9.45,85.3,3.76,10.83,9.63,.38,'645a52')
block(9.45,85.3,4.14,10.86,9.72,.72,'bc9e87')
block(9.45,85.3,4.86,10.97,9.83,.14,'ddd1bd')
for(let j=0;j<14;j++)block(4,80.58+j*.71,4.14,.046,.032,.73,'805f50')
for(let j=0;j<4;j++)batch('bulb',5.04,81.27+j*2.26,3.7,.41,.41,.09,'ffedcc')

owner=''
function engineering(put,L,h,f){
 const n=Math.max(2,Math.round(L/3.45)),w=L/n,dh=h/f
 for(let i=0;i<n;i++){
  let t=w*(i+.5)
  put(t-w*.5,.51,dh-.37,.32,1.09,h-dh+.6,'ece7d9')
  for(let k=0;k<f;k++){
   let z=k*dh
   put(t,.052,z+.95,w-.29,.166,2.2,'415a62','glass')
   put(t,.44,z+3.19,w,.96,.16,'d2cbbc')
   put(t,.24,z+.88,w,.57,.15,'b5b3a7')
   put(t,.23,z+2.53,w-.22,.14,.078,'bbc0bd')
   for(let j of [-1,0,1])put(t+w*.22*j,.193,z+.91,.071,.136,2.28,'b3b5ad')
   if(k>0&&(i*3+k*7)%5<3){
    put(t+w*.29,.53,z+1.06,.88,.78,.63,'b3b3a9')
    put(t+w*.29,.929,z+1.13,.69,.04,.46,'616562')
    for(let j=1;j<4;j++)put(t+w*.29,.96,z+1.09+j*.13,.74,.05,.046,'ceccc0')
   }
  }
  if(i===Math.floor(n/2)){
   put(t,.7,0,w,1.5,3.48,'453e31')
   put(t,.93,3.43,w+2.7,3.8,.46,'aca190')
   put(t,1.53,.06,w*.86,.35,3.16,'223e47','glass')
  }else for(let j of [-.34,0,.34])put(t+w*j,1.26,0,w*.51,1.56,1.11,'617d39','leaf')
 }
 put(L/2,.57,dh-.49,L,1.16,.87,'c3beaf')
 put(L/2,.63,h-.28,L,1.39,.42,'d3cdbc')
}
// Jong-Chin Hall. Leave a double-height passage into the central garden.
function buildCourt(b){
 const [v0,v1,v2,...rest]=b.p
 const lower=[v0,v1,[63,50.49],[63,38.6],[70.3,38.6],[70.3,18],[31.5,18],[31.5,38.6],[38,38.6],[38,51],v2,...rest]
 prism({p:lower,holes:[]},.01,7.49,b.c)
 prism(b,7.49,b.h-7.49,b.c)
 for(let j=0;j<8;j++)block(50.7,28,.026+j*.004,19.7-j*2,19.7-j*2,.032,j%2?'c0bdb0':'995e4b')
 block(50.7,45,.03,24.6,13,.047,'a49a8d')
 for(let side of [-1,1]){
  let x=50.7+side*26.43
  block(x,43,0,15.8,16.98,32.8,'d3d1c8')
  block(x,42,32.8,11.9,13.6,2.11,'dedbd6')
  block(x,41.8,34.9,6.5,10.2,1.69,'b8b5b1')
  block(x-side*7.18,51.63,7.7,.92,.21,20,'b0886f')
  for(let j=0;j<8;j++)for(let m=-1;m<2;m++){
   let u=x+3.88*m,h=1.14+j*3.72
   glassBox(u,51.57,h,2.56,.21,2.16,'324958')
   for(let z of [0,1.53,2.1])block(u,51.84,h+z,2.66,.45,.123,'e5e4de')
   block(u,51.83,h,.093,.2,2.14,'c6c2bc')
  }
  for(let y of [40,45.7,51.97])for(let l of [6.66,8.4,14.8])block(50.7+side*l,y,0,.95,1.01,7.48,'e6e5dd')
  block(50.7+side*15.6,47,0,5.8,9,7.52,'e2e0d9')
  for(let j=0;j<3;j++)block(50.7+side*(12+j*1.6),52,0,.24,.34,27.4,'dcdad2')
 }
 for(let z of [7.42,11.2,14.9]){
  block(50.7,51.14,z,37.6,3,.54,'ebeae1')
  if(z<14)for(let j=-4;j<=4;j++){
   glassBox(50.7+3.98*j,51.15,z+.5,3.84,.28,2.96,'324451')
   block(50.7+3.98*j,52.27,z+.3,.32,.49,3.51,'dfded8')
   block(50.7+3.98*j,52.53,z+.35,4.03,.25,.89,'e6e5df')
  }
 }
 block(50.7,51.12,15.4,38,2.75,10.7,'d8d9d4')
 for(let j=-5;j<=5;j++)for(let k=0;k<3;k++){
  let x=50.7+j*3.34,z=16.29+k*3.2
  for(let y of [-.6,.6])glassBox(x+y,52.55,z,1.02,.15,1.87,'485963')
  block(x,52.72,z+1.29,2.44,.23,.107,'e6e3d9')
  block(x,52.68,z-.09,2.45,.44,.109,'eeece5')
 }
 block(50.7,43.4,29.81,18.86,8.93,1.56,'c4c3ba')
 for(let j=0;j<5;j++)block(50.7,47.95,30.03+j*.231,17.33,.24,.095,'8d908d')
 for(let j=-5;j<=5;j++)glassBox(50.7+j*3,51.3,26.84,2.67,.3,1.76,'4c626b')
}
owner='行政大樓'
// Administration Building. Segment the bow so each sash follows the curve.
for(let j=0;j<16;j++){
 let a=-.7625+j*.10166667,x=54+10.9*sn(a),y=102.1-10.9*cs(a)
 let tile=(d,z,w,b,h,col,kind='solid')=>batch(kind,x+d*sn(a),y-d*cs(a),z,w,b,h,col,a)
 tile(-1.93,3.54,1.23,4,9.58,'d9d6c9')
 for(let z of [4.42,8.04]){
  tile(.092,z,1.135,.18,2.74,'566e74','glass')
  tile(.211,z,.071,.185,2.78,'cbc9bd')
  tile(.22,z+1.87,1.18,.09,.08,'d9d5c6')
  tile(.18,z-.16,1.21,.4,.175,'cbc6b4')
 }
 tile(.078,12.98,1.19,.44,.17,'ece8d9')
}
for(let j=0;j<4;j++){
 let a=(j-1.5)*.139
 inscription('行政大樓'[j],54+11.15*sn(a),11.97,102.1-11.15*cs(a),6.49,1.15,false,pi-a,'#523f24')
}
for(let j of [-1,1]){
 block(54+j*8.44,95.34,0,2.05,4.1,13.37,'e2dac6')
 for(let z of [1,4.73,8.34])glassBox(54+j*8.4,93.14,z,1.3,.44,2.79,'526167')
 for(let y of [88.72,92.7])for(let u of [2.65,7.41])block(54+j*u,y,0,.59,.59,4.4,'ded9cb')
}
block(54,92.5,4.14,17.44,9.77,.49,'b9b8ad')
for(let j of [0,1,2]){
 block(54,87.71,4.61+j*.39,17.38,.36,.225,'d3cbb8')
 for(let sign of [-1,1])block(54+sign*8.5,92,4.61+j*.39,.36,8.71,.225,'d3cbb8')
}
for(let j=-4;j<=4;j++){
 block(54+j*2.12,87.84,4.58,.12,.22,1.09,'686864')
 glassBox(54+j*1.51,95.87,.08,1.36,.39,3.77,'35464a')
}
inscription('行  政  大  樓',54,6.14,87.47,14,1.68,false,pi,'#b4963e')
owner='理學大樓'
// Science Building south entrance
for(let side of [-1,1]){
 block(114+side*8.14,-145.68,.02,5.6,1.78,15.49,'e5e0ce')
 block(114+side*11.25,-145.86,.02,.57,1.82,15.4,'a8644c')
 for(let x of [1.96,5.27])block(114+side*x,-145.94,0,.46,1.34,15.48,'e3d9bc')
 for(let i=0;i<13;i++)batch('leaf',114+side*(11.4+i*.86),-144.31,.21,1.81,1.43,1.37,'4c6735',i)
}
for(let j=-3;j<=3;j++){
 glassBox(114+1.44*j,-145.04,0,1.38,.26,3.93,'213339')
 block(114+1.44*j,-144.81,2.92,1.5,.17,.125,'a09d8c')
}
block(114,-143.77,4.04,18.72,6.38,.32,'665c50')
block(114,-143.77,4.36,18.82,6.52,.82,'a59986')
block(114,-143.77,5.18,19.13,6.86,.15,'cabca9')
inscription('理 學 大 樓',122.19,3.03,-144.75,5.8,.92,false,0,'#8d7137')
owner='學思樓'
// Hsueh-Szu. Deep horizontal slab edges, recessed galleries and end pier.
const hs=B.find(v=>v.n==='學思樓')
edges(hs.p,(put,L)=>{
 if(L<3.5)return
 for(let j=1;j<=9;j++){
  let z=j*hs.h/9
  put(L/2,1.06,z-.32,L+.06,1.88,.34,'a7a39c')
  put(L/2,1.97,z-.43,L+.06,.23,.12,'575651')
  if(j===9)continue
  put(L/2,1.91,z,L+.14,.19,.54,'999892')
  for(let h of [.6,.89])put(L/2,1.95,z+h,L,.079,.078,'464945')
  for(let i=.5;i<L;i+=2.1)put(i,1.94,z+.39,.066,.1,.55,'3e4140')
 }
})
block(71.91,-241.03,0,7.42,19.86,34.28,'ccc8bc')
for(let j=0;j<9;j++){
 let z=j*3.72
 block(75.69,-240.8,z+.24,.27,20.24,.43,'94918d')
 glassBox(75.8,-233.89,z+.9,.28,4.99,2.64,'374149')
 block(76.17,-233.81,z+.12,1.18,5.35,.41,'b6b1a8')
}
block(72,-241,34.2,8.01,20.49,.48,'c3bdb1')
owner='商學大樓'
// College of Business north entrance and glazed stair pavilion
for(let j=0;j<9;j++){
 let z=j*1.65
 glassBox(331,110.34,z,9.8,.28,1.53,'63838d')
 block(331,110.3,z+.02,10.27,.46,.13,'232c2e')
 for(let d of [-1,1]){
  glassBox(331+d*4.91,113.17,z,.24,5.65,1.57,'49666d')
  block(331+d*4.98,113.17,z,.31,6.18,.13,'283234')
 }
}
for(let j=-3;j<=3;j++)block(331+j*1.64,110.14,0,.14,.21,14.94,'202f30')
block(331,113.14,14.85,10.3,6.4,.2,'27373d')
glassBox(331,107.81,4.2,13.1,5.25,.17,'9fbbc1')
for(let j=-4;j<=4;j++)block(331+1.62*j,107.82,4.04,.16,5.28,.24,'354348')
for(let d of [-1,1]){
 for(let j=0;j<53;j++)block(331+8.09*d,113.41,2+j*.62,3.36,.24,.22,'54595a')
 block(331+6.38*d,107.3,0,.25,.25,4.13,'353f40')
}

owner=''
// Local coordinates for entrances: positive offset points out from the facade.
function doorway(x,y,a,w,rise,depth,wall,cap,treads=0){
 edges([[x-cs(a)*w/2,y-sn(a)*w/2],[x+cs(a)*w/2,y+sn(a)*w/2]],(put,L)=>{
  let z=treads*.154
  for(let i=0;i<treads;i++)put(w/2,depth*.6+(treads-i)*.35,0,w+.48,.386,.154*(i+1),'b2aca1')
  if(treads)put(w/2,depth*.29,0,w+.48,depth*.64,z,'b9b2a3')
  put(w/2,.46,z,w-.35,.98,rise-z,'243639')
  let count=Math.max(4,Math.round(w/1.46))
  for(let i=0;i<count;i++){
   let t=(i+.5)*w/count
   put(t,1,z+.07,w/count-.085,.12,rise-z-.35,'34515a','glass')
   put(t-w/count*.5,1.11,z,.083,.126,rise-z,'727c78')
   put(t,1.17,z+2.3,w/count,.09,.092,'a9aba4')
   if(i===Math.floor(count/2))for(let d of [-1,1])put(t-w/count*.5+d*.135,1.2,z+.84,.045,.105,.66,'cebea3')
  }
  put(w/2,depth*.48,rise,w+1.67,depth+.41,.32,cap)
  put(w/2,depth,rise+.11,w+1.72,.15,.38,wall)
  for(let side of [-1,1]){
   let t=w/2+side*(w*.5-.16)
   put(t,depth-.38,.01,.37,.48,rise,wall)
   if(treads>1){
    for(let i=0;i<treads;i+=2)put(t,depth*.6+(treads-i)*.35,.154*(i+1),.058,.067,.88,'605e5a')
    batch('solid',x+cs(a)*(t-w*.5)+sn(a)*(depth*.6+treads*.175+.175),y+sn(a)*(t-w*.5)-cs(a)*(depth*.6+treads*.175+.175),.94+z*.5,.076+treads*.383,.073,.074,'666664',a-pi/2,-.414)
   }
  }
  for(let i=0;i<4;i++)put((i+.5)*w/4,depth*.69,rise-.094,.75,.33,.081,'efe7da','bulb')
 })
}
const byName=n=>B.find(b=>b.n===n)
function detail(n,fn){owner=n;fn(byName(n));owner=''}
detail('土木水利館',b=>{
 let h=b.h,dh=h/b.f
 for(let x of [37.28,39.62,41.96]){
  block(x,-156.64,0,1.93,4.35,h+1.18,'e7e3db')
  block(x+.96,-155.37,.98,.46,1.04,h-.64,'414644')
  for(let j=1;j<11;j++)block(x,-154.447,j*dh/2,1.91,.061,.031,'98988d')
  block(x,-156.62,h+1.16,2,4.45,.11,'e5e6de')
 }
 doorway(49.35,-157.48,pi,9.1,3.28,3.16,'c9bcab','b0a08c',2)
 for(let t=0;t<4;t++)block(49.38,-154.14,3.42+t*.056,10.65,.081,.025,'796d5d')
 for(let x of [44.7,54])block(x,-154.39,.1,.51,.58,1.14,'d1c4ae')
 for(let j=0;j<8;j++)batch('leaf',56.2+j*1.4,-155.88,0,2.04,1.8,1.4,'4c6a39',j)
})
detail('資訊電機館',b=>{
 doorway(316,40.93,pi-.015,15.81,4.31,5.03,'b1aa93','567374',6)
 for(let i=-7;i<=7;i++)block(316+i*.98,43.71,4.66,.12,4.88,.092,'869f99')
 for(let d of [-1,1])for(let i=0;i<3;i++)block(316+d*(8.69+i*.48),41.34,.17,.31,2.1,18.49,'d1c6ab')
 for(let y of [4.34,9.55,14.8,19.72,24.86,30.08,35.18])block(366.41,y,.1,.82,.35,18.74,'ccb895')
 for(let z of [3.81,7.58,11.35,15.12])block(313.98,10.19,z,1.52,8.8,.24,'8e7964')
 inscription('資 訊 電 機 館',316,4.92,46.16,12,1.06,false,0,'#574c34')
})
detail('丘逢甲紀念館',b=>{
 doorway(178.5,123.84,-.024,14.72,6.87,4.99,'c1b6a2','838984',14)
 for(let i=0;i<6;i++)block(178.5,112.9+i*.52,.01,34,.55,.085*(i+1),'b1aa9b')
 for(let x of [170.78,186.22])block(x,117.73,.08,.67,7.85,2.46,'a59d91')
 for(let i=-6;i<=6;i++){
  let x=178.5+4.56*i,y=123.1-.024*(x-178.5)
  block(x,y,.15,.38,1.4,16.18,'cfbf9f')
  block(x,y-.59,15.18,1.11,.35,1.64,'b8a686',0,0,-.33)
 }
 block(178.5,123.37,16.03,64.34,3.11,.56,'baaa8c',-.024)
 inscription('丘 逢 甲 紀 念 館',178.5,7.28,118.53,15,1.07,false,pi,'#634c2c')
})
detail('科學與航太館',b=>{
 const h=b.h
 doorway(255,134.89,-.032,10.8,4.63,5.38,'576366','77959a',1)
 for(let i=-3;i<=3;i++){
  let x=255+i*1.92
  block(x,133.85,0,.165,1.21,h+.15,'606767')
  for(let f=1;f<8;f++)glassBox(x+.87,133.76,3.85*f+.13,1.69,.59,3.62,'5e7779')
  for(let j=1;j<17;j++)block(x+.87,133.31,j*1.85,1.86,.16,.081,'465258')
 }
 block(274,134.72,.04,14.47,1.95,18.55,'d2cfc8',-.032)
 for(let z of [2.51,5.96,13.39])glassBox(274,133.61,z,10.31,.25,.96,'303e41',-.032)
 for(let j=-5;j<=5;j++)block(274+j*1.22,133.55,10.92,.037,.055,7.66,'aca9a2')
 inscription('科 學 與 航 太 館',274,9.06,133.36,13.85,1.42,false,pi,'#544e45')
 for(let x of [230.13,243.79,296.91])block(x,139.72,.06,1.52,4.11,h,'d5d2ca')
})
detail('人文社會館',b=>{
 doorway(306,-24.65,pi-.028,7.46,4.56,3.05,'c0b8a4','686f69',6)
 for(let k=0;k<4;k++){
  let z=k*4.05
  glassBox(304,-24.83,z+.4,9.91,.71,2.93,'487d83')
  block(304,-24.4,z+1.89,10.48,.26,.12,'688280')
  block(304,-24.59,z,10.44,.95,.49,'b4765d')
 }
 for(let j=-3;j<=3;j++)block(304+j*1.665,-24.32,.03,.115,.25,16.14,'cbc6b8')
 block(304,-24.58,16.17,11.35,1.91,.56,'b6afa4')
})
detail('電子通訊館',b=>{
 doorway(341,-28.97,pi-.034,9.44,3.69,4.88,'ab9884','8c7765',1)
 for(let j=0;j<9;j++){
  let x=327.19+j*3.37
  block(x,-24.68,.05,.21,.21,10.52,'d0cec7')
  block(x,-26.63,10.44,.2,4.05,.18,'bdb9b1')
 }
 for(let z of [3.58,7.24,10.5]){
  block(340.61,-24.52,z,27.53,.26,.17,'d3cab8')
  for(let j=0;j<8;j++)block(340.61,-24.89-j*.5,z,27.47,.12,.107,'7c817b')
 }
})
detail('育樂館',b=>{
 doorway(71.98,-85.5,1.534,12,4.02,4.18,'bebcb1','737e7e',1)
 for(let j=0;j<2;j++){
  let dir=j?1:-1,z=j*5.33
  for(let i=0;i<31;i++){
   let y=-107.5+dir*(i-15)*.36
   block(73.55+j*2.2,y,z+i*.172,2.24,.38,.17,'888b89')
   block(74.65+j*2.2,y,z+i*.172+.14,.056,.057,.97,'505957')
  }
  block(74.65+j*2.2,-107.5,z+3.69,12.39,.08,.079,'485255',pi/2,dir*.446)
  block(74.61,-107.5+dir*6.42,z+5.18,5.55,2.16,.2,'a8a9a6')
 }
 for(let z of [5.32,10.64])block(72.54,-89.38,z,2.52,69.24,.21,'888e89',-.04)
 for(let j=0;j<15;j++)block(73.3+j*.165,-122+j*4.62,0,.21,.22,15.9,'a3a499')
})
detail('體育館',b=>{
 doorway(227.5,-205.24,pi-.08,23.5,5.57,6.58,'93a3a9','566b73',4)
 for(let i=-10;i<=10;i++){
  let x=227.5+i*1.28
  block(x,-201.96-(x-227.5)*.08,5.81,.138,6.7,.14,'c8d1d1')
 }
 for(let z of [7.89,15.94,20.38]){
  edges(b.p,(put,L)=>{put(L/2,.7,z,L+.23,1.63,.38,'b5c1c5')})
 }
 for(let i=0;i<20;i++){
  let a=i*pi/20
  block(253.47+20.16*cs(a),-225.36+20.28*sn(a),.13,.26,.34,24.88,'a6b2b3',a)
 }
 block(227,-198.08,5.57,24.34,.44,.98,'4b6468',-.08)
 inscription('逢 甲 大 學 體 育 館',227,6.02,-197.53,19,1.07,false,.08,'#f9f9ec')
})
detail('行政二館',b=>{
 doorway(119,95.61,-.019,9.62,3.53,3.28,'b1aea4','676f70',1)
 glassBox(119,95.02,3.78,8.6,1.27,11.61,'59727e')
 for(let j=-4;j<=4;j++)block(119+j*1.07,94.3,3.74,.099,.138,11.75,'768282')
 for(let i=0;i<10;i++)block(119,94.22,3.83+i*1.245,8.72,.1,.098,'889395')
 for(let sign of [-1,1])block(119+sign*4.6,95.01,.01,.52,2.21,15.5,'8c857e')
})
detail('語文大樓',b=>{
 doorway(58,-15.76,pi-.009,7.81,3.18,2.79,'d7d1bf','938878',1)
 for(let i=0;i<14;i++)block(35.1+3.52*i,-14.65,.06,.22,.43,15,'d8cbb2')
 for(let z of [3.8,7.6,11.4])block(58.38,-15.2,z,48.84,1.76,.22,'c4bba9',-.009)
})
detail('建築館',b=>{
 doorway(34.42,-6.51,1.56,7.84,3.36,2.58,'d3cbba','9d9282',1)
 for(let k=0;k<4;k++)for(let j=0;j<6;j++)block(34.94,-13.64+j*3.43,3.8*k+.16,1.53,.15,3.44,'c6c1b1')
})
detail('文華創意中心',b=>{
 for(let j=0;j<11;j++){
  let y=-150.27-j*9.41,x=5.4+.034*(y+144)
  for(let k=-4;k<=4;k++)block(x-1.32,y+k*.89,3.91,2.8,.108,.18,'bdaa86',-.035)
  block(x-1.95,y,0,.19,.22,3.89,'b0b2a7')
 }
})
detail('i-Hub 智慧創新港',b=>{
 doorway(337,-255.9,pi+.019,8.4,3.74,3.01,'727570','475253')
 block(337,-255.6,4.17,8.47,.61,7.12,'6a706f')
 for(let i=-2;i<=2;i++)glassBox(337+i*1.55,-255.11,4.59,1.39,.47,6.17,'425d63')
 inscription('i H u b',337,4.14,-252.79,7.1,1.21,false,0,'#e2cba3')
})
detail('天主教立德中心',b=>{
 doorway(172.1,-145.23,pi-.03,4.11,3.02,2.1,'c9b8a6','887366',1)
 block(172.08,-145.17,2.76,.107,.24,1.31,'896f52')
 block(172.08,-145.17,3.6,.84,.24,.114,'896f52')
})
detail('校警隊',b=>{
 doorway(105,145.52,0,5.32,3.29,2.19,'ded4c5','828e85')
 block(105,143.23,3.09,6.82,.21,.71,'304f50')
 inscription('校 警 隊',105,3.44,143.08,5.14,.82,false,pi,'#f3ead6')
})
detail('車庫',b=>{block(65,146.48,3.52,20.74,1.63,.22,'8c948e')})

// Additional roof shapes and openings interpreted from public aerials and street-level views.
function hip(x,y,w,d,h,r,c){
 const p=[x-w/2,y-d/2],q=[x+w/2,y+d/2],a=[p[0],h,p[1]],b=[q[0],h,p[1]],k=[q[0],h,q[1]],m=[p[0],h,q[1]]
 let u=[x-w*.5+d*.49,h+r,y],v=[x+w*.5-d*.49,h+r,y]
 panel([a,b,v,a,v,u,k,m,u,k,u,v],c);panel([m,a,u,k,v,b],'928d80')
 block(x,y,h+r,w-d*.97,.19,.14,'d4d0c4')
}
function grate(x,y,z,w,d,col,step=1.33,a=0){
 block(x,y,z,w,d,.22,col,a)
 for(let j=-w/2;j<=w/2;j+=step)block(x+j*cs(a),y+j*sn(a),z+.225,.048,d,.047,'c5c8bf',a)
 for(let j=-d/2;j<=d/2;j+=step*1.45)block(x-j*sn(a),y+j*cs(a),z+.225,w,.057,.052,'a7b4b7',a)
}
function tiledRoof(x,y,w,d,h,a=0){
 const rise=1.66,edge=d/2+.51,len=Math.hypot(edge,rise),slope=Math.atan2(rise,edge)
 const tr=(u,v)=>[x+u*cs(a)-v*sn(a),y+v*cs(a)+u*sn(a)]
 for(let k of [-1,1]){
  block(...tr(0,k*edge/2),h+rise/2,w+1.03,len,.137,'343d49',a,0,k*slope)
  for(let i=-w/2-.45;i<w/2+.48;i+=.24)block(...tr(i,k*edge/2),h+rise/2+.107,.071,len,.073,'51596a',a,0,k*slope)
  const p=(t,z)=>{let [X,Y]=tr(k*w/2,t);return [X,z,Y]}
  panel([p(-edge+.45,h),p(edge-.45,h),p(0,h+rise)],'e4ded3')
  block(...tr(0,k*edge),h-.053,w+1.22,.155,.19,'68503e',a)
 }
 block(x,y,h+rise+.041,w+1.21,.28,.19,'3c434a',a)
}
function heritageHouse(b){
 const wall='dedcd0'
 prism(b,0,3.55,wall)
 tiledRoof(131.64,-28.66,17.73,8.36,3.56,-.035)
 tiledRoof(136.26,-23.15,10.1,8.5,3.62,pi/2-.036)
 edges(b.p,(put,L,a,x,y)=>{
  let cnt=Math.max(1,Math.round(L/3.62)),w=L/cnt
  for(let i=0;i<cnt;i++){
   let t=w*(i+.5),door=x<133&&x>131&&i===1
   let z=door?.135:.83,h=door?2.66:1.93
   put(t,.067,z,1.69,.17,h,'514138')
   put(t,.17,z+.1,1.44,.11,h-.21,'243436','glass')
   for(let j of [-1,0,1])put(t+j*.35,.26,z,.071,.105,h,'49332c')
   put(t,.213,z+h-.52,1.59,.14,.086,'49332c')
   put(t,.146,z-.054,1.82,.34,.124,'aaa593')
  }
  put(L/2,.08,.01,L,.2,.25,'989387')
 })
 owner=""
 for(let x of [119,123.6,128.2])block(x,-16.69,.04,2.5,.7,.4,'a6a69c')
}
detail('土木水利館',b=>{
 const h=b.h
 owner=""
 block(47.4,-146.95,.02,6.11,3.48,4.27,'414c4a')
 for(let j=0;j<18;j++)block(47.4,-145.12,.26+j*.223,6.44,.24,.091,'7a8781')
 for(let x of [41.44,51,56.38])block(x,-141.27,.03,2.78,.69,.44,'978e81')
 owner=b.n
 for(let j=0;j<3;j++)block(33+j*3.08,-178.4,h+.22,2.1,2.85,.69,'c3c0b3')
 block(43,-172,h+.23,3.42,3.56,.48,'a2a298')
 block(43,-172,h+.71,2.82,2.95,.1,'6b7575')
 for(let y of [-182.14,-163.91])block(71.83+(y+182)*.059,y,0,1.61,9.71,h-.12,'d1c8bc',-.058)
 for(let j=0;j<12;j++)block(73,-172.2,.28+j*.126,.32,10.3,.059,'666f64',-.06)
})
detail('行政大樓',b=>hip(53.83,106.11,61.3,19.13,12.39,2.76,'c0bdb4'))
detail('行政二館',b=>grate(119.1,137.15,15.69,13.8,11.2,'aaa8a0',1.09))
detail('圖書館',b=>{
 for(let [x,y,w,d] of wells.slice(0,4)){
  grate(x+w/2,y+d/2,b.h+.94,w+.75,d+.8,'b7b7ac',1.2)
 }
 for(let y of [71.74,110.9]){
  block(263.95,y,19.87,6,7.45,1.59,'b3ada0')
  const fan=new T.CylinderGeometry(1.9,2.12,.71,24)
  mesh(fan,mat('898d8b')).position.set(264,21.83,y)
  for(let i=0;i<6;i++)block(264,y,22.17,3.85,.086,.082,'c2bab1',i*pi/6)
 }
})
detail('理學大樓',b=>{
 grate(108.11,-166.06,b.h+.225,16.84,15.77,'4e5864',1.31)
 for(let j=0;j<6;j++)block(119+j*2.26,-171.67,b.h+.28,2.12,11,.58,'cdc9bc')
 block(120.54,-165.91,15.52,3.13,17.45,.84,'918f86')
})
detail('商學大樓',b=>{
 grate(332.28,131.03,b.h+.57,34.13,11.39,'556674',1.13,-.049)
 for(let i=0;i<5;i++)block(357+i*1.38,131.08,b.h+.24,1.11,6.02,1.26,'b9b6aa')
 for(let i=0;i<4;i++)block(307.93+i*4.43,140.71,b.h+.23,3.66,4.47,.68,'a6a69d')
})
detail('學思樓',b=>{
 grate(23.4,-237.41,b.h+.43,15.76,17.47,'4f606c',1.11,-.019)
 for(let j=0;j<16;j++){
  let x=32.25+2.34*j
  block(x,-244.66,b.h+.29,1.7,4.11,1.19,'a7a7a0')
  block(x,-244.66,b.h+1.51,1.24,2.79,.1,'575e61')
 }
 block(57,-234.59,b.h+.28,17.83,4.94,1.46,'878987')
})
detail('忠勤樓',b=>{
 // Two fabric canopies flanking the centre of the courtyard.
 for(let k of [-1,1]){
  let x=50.9+k*10.69,verts=[],n=12
  function point(i,j){
   let u=i/n*2-1,v=j/n*2-1
   return [x+6.79*u*(.79+.21*v*v),28.96+1.04*(u*u+v*v)+1.34*u*v*k,28+8.35*v*(.77+.23*u*u)]
  }
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)verts.push(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j),point(i+1,j+1),point(i,j+1))
  panel(verts,'f6f3e6')
  for(let i of [0,n])for(let j of [0,n]){
   let [X,Z,Y]=point(i,j)
   block(X,Y,26.46,.129,.129,Z-26.46,'827f77')
   block(X,Y+(j?1:-1)*1.21,26.4,.25,2.78,.24,'918d82')
  }
 }
})
detail('資訊電機館',b=>{
 block(297,12.76,b.h+.228,26.05,13.71,.17,'737773')
 block(297,10.44,b.h+.43,26.44,8.11,.31,'d2cabc')
 for(let j=0;j<8;j++)block(269.9+j*2.86,14.13,19.2,.21,13.5,.35,'beb9ae')
 for(let j=0;j<7;j++)block(264.75+j*2.01,8.32,19.18,1.46,2.65,1.04,'969890')
})
detail('人文社會館',b=>{
 let h=b.h
 for(let j=0;j<4;j++){
  let z=j*h/4
  block(284.9,-45.19,z+.29,46.76,.82,.99,'d2cdbe',-.027)
  for(let i=0;i<15;i++)block(263.7+i*3,-44.92-i*.081,z,.17,.56,h/4,'904c41')
  for(let u of [0,.6])block(271,-45.28,z+.29+u,19.41,.31,.09,'eddfcc',-.027)
 }
 for(let y of [-45.47,-23.77]){
  let x=y< -30?295.52:306.42
  glassBox(x,y,.6,7.56,.96,h-.73,'507581')
  for(let j=-2;j<=2;j++)block(x+j*1.8,y+(y< -30?-.58:.58),.61,.104,.2,h-.64,'d5d6d1')
 }
 doorway(295.45,-45.54,-.027,8.29,4.43,3.75,'bdc8c6','829899',7)
 block(295,-35.55,h+.27,17.37,6.31,1.46,'b4b2a8')
})
detail('電子通訊館',b=>{
 for(let j=0;j<5;j++){
  let z=j*b.h/5
  block(340.26,-45.91,z+.24,48.9,.95,1.01,'d1d0c3',-.035)
  if(j<3){
   block(348.1,-46.41,z+.16,25.52,.8,1.21,'90483a',-.035)
   for(let dz of [.35,.94])block(348.1,-46.84,z+dz,25.52,.18,.09,'e1d5bf',-.035)
  }
 }
 for(let i=0;i<17;i++)block(335.63+i*1.51,-46.13-i*.053,.04,.16,.92,11.21,'d6d3c9')
 block(320.72,-25.1,0,9.71,2.37,19.52,'ae6c5c')
 for(let j=0;j<5;j++)for(let i=-1;i<=1;i++){
  let x=320.72+3.09*i,z=j*3.77
  glassBox(x,-23.82,z+.68,2.91,.23,2.36,'527883')
  block(x,-23.6,z+2.41,2.95,.12,.09,'acc3bc')
  block(x,-23.66,z+.67,.086,.12,2.37,'c3c7b9')
 }
 block(320.71,-24.53,19.25,10.51,4.66,.41,'d9d4c5')
})
detail('文華創意中心',b=>{
 for(let j=0;j<49;j++){
  let y=-250+j*2.13,x=2.07+(y+250)*.0345
  block(x-.67,y,11.98,5.01,.09,.115,'92a4a0',-.034)
  if(j%4===0)block(x+.19,y,7.84,.15,.21,4.17,'9ca59d')
 }
 for(let k=-6;k<=5;k++)block(3.54+.31*k,-190,3.78,.13,10,.26,'c4ae92')
 grate(3.18,-226.8,11.69,6.7,43.62,'678083',1.21,-.034)
})
detail('人言大樓',b=>{
 for(let y of [-36,-19])block(223,y,39.84,9.64,6.76,.38,'925e4b')
 for(let side of [-1,1]){
  block(223+side*13.1,-27.39,39.88,18.12,2.56,.43,'aba294')
  for(let j=0;j<4;j++)block(223+side*(12+j*2.83),-33.51,39.88,2.27,2.73,.85,'b0afa6')
 }
})
detail('工學館',b=>{
 for(let j=0;j<5;j++)for(let i=0;i<4;i++)block(150.21+3*i,18.24+3*j,.046,3,3,.048,(i+j)%2?'b89776':'7a774d')
 for(let i=0;i<3;i++){
  const vent=new T.CylinderGeometry(1.33,1.49,.96,24)
  mesh(vent,mat('b0aca1')).position.set(140+i*8.01,19.64,1.85-i*.34)
 }
})
// A translucent rain cover over the outdoor pool. The lane markings remain visible.
{
 const skin=new T.MeshStandardMaterial({transparent:true,opacity:.49,color:0x475b70,side:T.DoubleSide,roughness:.58,depthWrite:false})
 for(let i=0;i<12;i++){
  let y=-244.21+2.73*i,t=(i-6)/6,u=t+1/6,z=9.24-t*t*2.18,Z=9.24-u*u*2.18
  let o=mesh(new T.PlaneGeometry(51.25,Math.hypot(2.73,Z-z)),skin)
  o.position.set(317.39,(z+Z)/2,y+1.365);o.rotation.x=-pi/2-Math.atan2(Z-z,2.73)
  for(let j=0;j<=8;j++){
   let x=291.76+j*6.41
   block(x,y+1.365,(z+Z)/2-.1,.13,Math.hypot(2.73,Z-z),.17,'768088',0,0,-Math.atan2(Z-z,2.73))
  }
 }
 for(let j=0;j<=8;j++)for(let y of [-244.21,-211.45])block(291.76+j*6.41,y,0,.23,.25,7.18,'868c8e')
}

// Reuse a single alpha-tested leaf texture on crossed branch clusters.
{
 const canvas=document.createElement('canvas');canvas.width=canvas.height=256
 const c=canvas.getContext('2d')
 let seed=1046,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<48;i++){
  let a=i*2.399,v=Math.sqrt(i/48)*98,ox=128+cs(a)*v,oy=128+sn(a)*v*.93
  for(let j=0;j<85;j++){
   let b=rand()*tau,r=rand()**.6*29,x=ox+cs(b)*r,y=oy+sn(b)*r
   let light=Math.min(255,126+rand()*112+(128-y)*.42)
   c.fillStyle='rgb('+light+','+light+','+light+')';c.beginPath();c.ellipse(x,y,1.4+rand()*2.4,3+rand()*4,a+j,0,tau);c.fill()
  }
 }
 let tex=new T.CanvasTexture(canvas);tex.anisotropy=4
 const mat=new T.MeshLambertMaterial({map:tex,alphaTest:.39,side:T.DoubleSide})
 const items=batches.leaf
 const clusters=new T.InstancedMesh(new T.PlaneGeometry(1.48,1.36),mat,items.length*2)
 let j=0
 for(let [M,col] of items){
  let tint=col.clone().multiplyScalar(1.63)
  for(let tilt of [0,pi*.5]){
   const v=M.clone().multiply(new T.Matrix4().makeRotationX(tilt+rand()*.29))
   clusters.setMatrixAt(j,v);clusters.setColorAt(j++,tint)
  }
  M.scale(new V(.77,.77,.77))
 }
 clusters.receiveShadow=true;s.add(clusters)
}
// Fine paving seams in the pedestrian areas, faded out at a distance.
ground.material.onBeforeCompile=sh=>{
 sh.vertexShader='varying vec2 paving;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npaving=vec2(position.x+260.,-position.y-54.);')
 sh.fragmentShader='varying vec2 paving;\n'+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 float fade=1.-smoothstep(.026,.17,max(fwidth(paving.x),fwidth(paving.y)));
 if(fade>0.){
  vec2 uv=paving*vec2(1.67,3.33);
  bool avenue=paving.x>1.&&paving.x<174.&&paving.y>54.&&paving.y<96.;
  bool library=paving.x>194.&&paving.x<225.&&paving.y>58.&&paving.y<120.;
  bool east=paving.x>368.&&paving.x<524.&&paving.y>28.&&paving.y<73.;
  if(avenue||east||library){
   if(avenue)uv.x+=.5*mod(floor(uv.y),2.);
   if(library)uv=paving*1.5;
   vec2 seam=abs(fract(uv)-.5);
   float grout=smoothstep(.453,.49,max(seam.x,seam.y));
   float tile=fract(sin(dot(floor(uv),vec2(12.9898,78.233)))*43758.55);
   diffuseColor.rgb*=1.+fade*((tile-.5)*.15-.21*grout);
  }
  vec2 q=floor(paving*38.);
  float noise=fract(sin(dot(q,vec2(12.9898,78.233)))*43758.55);
  diffuseColor.rgb*=1.+fade*(noise-.5)*.19;
 }`)
}

for(let [type,items] of Object.entries(batches)){
 let leaf=type==='leaf',glass=type==='glass'
 let geo=leaf?new T.IcosahedronGeometry(.5,0):type==='bark'?new T.CylinderGeometry(.29,.58,1,6):new T.BoxGeometry()
 if(leaf){
 let a=geo.attributes.position
 for(let j=0;j<a.count;j++){
 let x=a.getX(j),y=a.getY(j),z=a.getZ(j),f=1+.13*Math.sin(71*x+69*y+77*z)
 a.setXYZ(j,x*f,y*f,z*f)
 }
 geo.computeVertexNormals()
}
let m=new T.MeshStandardMaterial({roughness:glass?.22:.92,metalness:glass?.08:0})
 finish(m,type);let o=new T.InstancedMesh(geo,m,items.length)
 items.forEach(([M,c],i)=>{o.setMatrixAt(i,M);o.setColorAt(i,c)})
 o.userData.bin=type;o.castShadow=!glass;o.receiveShadow=true;s.add(o)
}
renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
