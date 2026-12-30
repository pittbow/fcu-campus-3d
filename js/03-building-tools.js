// 蓋房子用的工具函式：牆、窗、屋頂、立面　（原第三版第 205–590 行）
let owner=''
const batches={},obj=new T.Object3D()
function batch(type,x,y,z,w,d,h,col,a=0,tilt=0,roll=0){
 if(!(w>0&&d>0&&h>0))return
 obj.position.set(x,z+h/2,y);obj.scale.set(w,h,d);obj.rotation.set(roll,-a,tilt,'YXZ');obj.updateMatrix()
 ;(batches[type]??=[]).push([obj.matrix.clone(),new T.Color('#'+col),owner])
}
function block(...p){batch('solid',...p)}
function glassBox(...p){batch('glass',...p)}
block(260,-54,-7,640,480,6.97,'918f82')
block(260,-54,-9,638,478,2,'42514c')
function finish(m,type){
 m.customProgramCacheKey=()=>type
 m.onBeforeCompile=shader=>{
 shader.uniforms.nightMix=nightMix
 shader.vertexShader='varying vec3 surveyPos;\n'+shader.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 #ifdef USE_INSTANCING
 surveyPos=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
 #else
 surveyPos=(modelMatrix*vec4(transformed,1.)).xyz;
 #endif`)
 shader.fragmentShader=`uniform float nightMix;
 varying vec3 surveyPos;
 float grit(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 surface=vec2(surveyPos.x+surveyPos.z,surveyPos.y);
 float level=surveyPos.y;
 float shade=.77+.23*smoothstep(0.,6.,level);
 `+(type==='leaf'?`
 float grain=grit(floor((surface+surveyPos.zy*.6)*8.));
 float canopy=grit(floor(4.*(surface+surveyPos.zy*.76)));
 diffuseColor.rgb*=shade*(.43+.62*grain+.59*canopy);
 
 `:type==='glass'?`
 vec3 refl=reflect(normalize(surveyPos-cameraPosition),normalize(inverseTransformDirection(vNormal,viewMatrix)));
 float blue=smoothstep(-.1,.26,refl.y+.034*sin(24.*refl.z+refl.x*21.));
 diffuseColor.rgb=mix(diffuseColor.rgb*.91,vec3(.28,.45,.57),blue*.74);
 diffuseColor.rgb*=shade*(.87+.13*sin(1.8*surface.x));
 `:`
 vec2 planeUV=abs(dFdx(level))+abs(dFdy(level))<.0001?surveyPos.xz:surface;
 float scale=max(fwidth(planeUV.x),fwidth(planeUV.y));
 float grain=grit(floor(planeUV*13.));
 float colorTile=grit(floor(planeUV*vec2(1.3,2.0)));
 diffuseColor.rgb*=shade*(.94+.12*colorTile+(.25*grain-.125)*(1.-smoothstep(.09,.45,scale)));
 if(diffuseColor.r>diffuseColor.g*1.75&&level>3.9){
 vec2 brick=planeUV*vec2(3.4,10.);
 brick.x+=mod(floor(brick.y),2.)*.5;
 vec2 edge=abs(fract(brick)-.5);
 float mortar=smoothstep(.416,.49,max(edge.x,edge.y))*(1.-smoothstep(.05,.16,scale));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.57,.44,.37),.55*mortar);
 }
 `))
 if(type==='glass'||type==='bulb'){
 shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 float lit=grit(floor(vec2((surveyPos.x+surveyPos.z)*.225,level*.265)));
 if(surveyPos.x>194.&&surveyPos.x<253.&&surveyPos.z>-42.&&surveyPos.z< -12.){
 lit=mix(.31,.8,smoothstep(24.,30.,level)*.49+.37);
 lit+=.29*step(.78,grit(floor(vec2(surveyPos.x*.49,level*.299))));
 if(abs(surveyPos.x-223.)<12.&&level<8.)lit=.76;
 }
 vec3 indoor=mix(vec3(.7,.74,.69),vec3(1.,.65,.31),lit);
 totalEmissiveRadiance+=nightMix*${type==='bulb'?'vec3(1.6,1.18,.7)':'indoor*(.035+.62*step(.63,lit))'};
 `)
 }
 }
 return m
}
function mat(c){return finish(new T.MeshStandardMaterial({color:'#'+c,side:T.DoubleSide}),'wall')}
function mesh(g,m){
 let o=new T.Mesh(g,m);o.userData.house=owner;o.castShadow=o.receiveShadow=true;s.add(o);return o
}
function prism(b,z,h,c){
 let path=p=>p.map(([x,y])=>new T.Vector2(x,-y)),shape=new T.Shape(path(b.p));for(let hole of b.holes)shape.holes.push(new T.Path(path(hole)))
 let g=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false});g.rotateX(-pi/2);mesh(g,mat(c)).position.y=z
}
function edges(p,fn){
 for(let i=1;i<p.length;i++){
 let [x,y]=p[i-1],[X,Y]=p[i],a=Math.atan2(Y-y,X-x),L=Math.hypot(X-x,Y-y)
 if(L<.12)continue
 function local(t,o,z,w,d,h,c,type='solid',tilt=0){
 batch(type,x+t*cs(a)+o*sn(a),y+t*sn(a)-o*cs(a),z,w,d,h,c,a,tilt)
 }
 fn(local,L,a,x,y)
 }}
function panel(p,c){
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p.flat(),3));g.computeVertexNormals();mesh(g,mat(c))
}
// Continuous folded roofs. Coordinates are metres east, south, elevation.
// Each edge and its curtain wall use the same control line.
function foldedCampus(){
 const parts=B.filter(b=>b.s==='kuma')
 const heights=[[15.6,9.35,.25,7.95,7.8,9.3,10.8,12.7,17.15],[9.1,9.4,11.2,11.75,10.2,9.1],[.26,6.08,8.1,9.45]]
 const [main,south,west]=parts.map((b,i)=>b.p.slice(0,-1).map(([x,y],j)=>[x,y,heights[i][j]]))
 const [A,B1,C,D,E,F,G,H,I]=main,[J,K,L,M,N,O]=south,[P,Q,U,W]=west
 const mid=[461,1,10.48],ridge=[476,-16,11.55],toe=[517,75.25,7.1]
 const meet=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
 const lip=meet(K,L,.25),rim=meet(K,L,.96),apex=meet(B1,A,.095)
 const spine=meet(G,H,.37),base=meet(C,D,.14),joint=meet(C,B1,.37)
 const fine=document.createElement('canvas');fine.width=2048;fine.height=1792
 const k=fine.getContext('2d');k.scale(12,12);k.translate(-369,61)
 let r=179,rand=()=>((r=r*48271%2147483647)/2147483647)
 function paint(col,x,y,w,d){k.fillStyle='#'+col;k.fillRect(x,y,w,d)}
 paint('627739',369,-61,171,150)
 for(let j=0;j<155000;j++)paint(['718342','899750','435d29','9aa953','58692f'][j%5],369+rand()*171,-61+rand()*150,.08+rand()*.52,.12+rand()*.44)
 function stripes(bounds,angle,first,steps,lights){
  k.save();k.beginPath();bounds.forEach(([x,y],i)=>i?k.lineTo(x,y):k.moveTo(x,y));k.closePath();k.clip()
  k.translate(...first);k.rotate(angle)
  let pos=0
  for(let gap of steps){
   pos+=gap
   let w=gap>7?1.63:1.29
   paint('414e37',pos-.2,-149,w+.46,295);paint('d6dbd7',pos,-149,w,295)
   for(let dx of [.13,w-.14])paint('a7b1b0',pos+dx,-149,.064,295)
   for(let j=-142;j<149;j+=3.15)paint('878f8e',pos,j,w,.06)
  }
  for(let [t,d] of lights){
   paint('c9cdca',t-.3,-147,d+.6,294);paint('606d7b',t,-147,d,294)
   for(let j=0;j<d;j+=.95)paint('89959f',t+j,-147,.068,294)
   for(let j=-145;j<145;j+=1.94)paint('adb4bf',t,j,d,.074)
   for(let j=-139;j<145;j+=9.7)paint('464f59',t,j,d,.17)
  }
  k.restore()
 }
 const dense=Array(22).fill(3.88)
 stripes([C,B1,A,I,H,G,D],-.36,[398,31],[26,6,5,4,4,10.3,...dense],[[47.5,6.6]])
 stripes([D,G,F,E],.35,[380,-37],[2,4,4,4,4,4,4,4,5,6,9,18,6,4,4,4],[])
 stripes(south,-.105,[425,44],[19,11,5,4,4,4,4,4,4,17,4,4,4,4,4],[[61.9,12.7]])
 stripes([B1,apex,[517,38],rim,lip],-.92,[447,28],Array(19).fill(2.82),[])
 stripes(west,.57,[378,44],dense,[])
 const stone=document.createElement('canvas');stone.width=512;stone.height=512
 const t=stone.getContext('2d')
 for(let x=0;x<32;x++)for(let y=0;y<32;y++){
  let z=rand()<.068?122:169+rand()*24;t.fillStyle='rgb('+z+','+(z+2)+','+(z+4)+')';t.fillRect(x*16,y*16,16,16)
  t.fillStyle='#54575045';t.fillRect(x*16,y*16,.77,16);t.fillRect(x*16,y*16,16,.77)
 }
 const surfaces=[[],[]]
 function face(deck,...vertices){for(let i=1;i<vertices.length-1;i++)surfaces[deck].push(vertices[0],vertices[i],vertices[i+1])}
 function beam(v,u,w,d,offset,col,side=0){
  let [x,y,z]=v,[X,Y,Z]=u,a=Math.atan2(Y-y,X-x),l=Math.hypot(X-x,Y-y)
  block((x+X)/2+side*sn(a),(y+Y)/2-side*cs(a),(z+Z-d)/2+offset,Math.hypot(l,Z-z)+.036,w,d,col,a,Math.atan2(Z-z,l))
 }
 function edge(v,u,wall=true){
  let [x,y,z]=v,[X,Y,Z]=u,l=Math.hypot(X-x,Y-y),a=Math.atan2(Y-y,X-x),n=Math.ceil(l/1.43),w=l/n
  beam(v,u,.26,.38,-.17,'a4abae');beam(v,u,.33,.075,.036,'e1e4df')
  if(!wall)return
  beam(v,u,1.82,.2,-.36,'3c4947',-.9)
  for(let i=0;i<n;i++){
   let t=(i+.5)/n,h=z+(Z-z)*t-.36,xx=x+(X-x)*t,yy=y+(Y-y)*t
   function put(o,b,W,D,H,c,type='solid'){batch(type,xx+sn(a)*o,yy-cs(a)*o,b,W,D,H,c,a)}
   put(-1.68,.025,w+.05,.2,h,'294245','glass')
   put(-1.54,0,.115,.38,h,'77796d')
   if(i%3===1)put(-1.24,0,.18,.68,h,'997452')
   for(let j=2.65;j<h-.34;j+=3.35)put(-1.55,j,w,.28,.115,'737976')
  }
 }
 face(0,C,joint,base);face(0,base,joint,B1,D)
 face(0,D,E,F,G);face(0,D,B1,mid);face(1,D,mid,spine,G)
 face(0,spine,mid,ridge);face(0,mid,B1,A,ridge);face(0,spine,ridge,H);face(0,ridge,A,I,H)
 face(0,B1,apex,rim,lip)
 beam(apex,rim,.21,.36,-.15,'bdc2be')
 beam(ridge,I,.39,.24,.08,'617480')
 face(0,J,K,L,M,N,O);face(0,P,Q,U,W)
 // Public walk and the lower concourse linking the three roofs.
 face(1,C,P,Q,B1);face(1,Q,J,K,B1);face(1,Q,O,J);face(1,Q,U,O);face(1,U,N,O);face(1,U,toe,N)
 face(1,N,toe,M);face(1,B1,K,lip)
 const walk1=[376.2,38.41,.042],walk2=[377.3,41.44,.042]
 face(1,C,walk1,walk2,P)
 beam(walk1,C,.14,.22,-.066,'b8b7ac')
 beam(walk2,P,.14,.22,-.066,'b8b7ac')
 for(let j=0;j<18;j++){
  let x=457+j*3.24,y=29-(x-447)*.448+4.1
  batch('leaf',x,y,.03,3.51,2.16,1.38,j%2?'4d6b30':'5f7832',-.42)
  if(j%2===0)batch('leaf',x+1,y+4,.19,2.62,2.66,1.85,'6e8039',.6)
 }
 for(let j=0;j<14;j++){
  let x=459+j*3.92,y=32+(x-447)*.083
  batch('leaf',x,y,.02,4.46,2.17,1.38,'48652c',.07)
 }
 for(let wing of [main,south,west])for(let i=0;i<wing.length;i++)edge(wing[i],wing[(i+1)%wing.length])
 for(let [v,u] of [[U,toe],[toe,M],[C,P]])edge(v,u,false)
 for(let j=0;j<2;j++){
  let pos=[],uv=[]
  for(let [x,y,z] of surfaces[j]){pos.push(x,z,y);uv.push(...(j?[x/22,y/22]:[(x-369)*12/2048,1-(y+61)*12/1792]))}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals()
  let map=new T.CanvasTexture(j?stone:fine);map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=8;map.colorSpace=T.SRGBColorSpace
  mesh(g,new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.82}))
 }
 for(let [v,u] of [[D,G],[G,spine],[mid,spine],[D,mid]])beam(v,u,.34,.11,.045,'c8cfce')
 // North stair rises to G. Flared steps and continuous metal edge rails.
 for(let i=0;i<62;i++){
  let f=(i+.5)/62,h=10.8*(i+1)/62
  block(460.7+f*3.96,-51.8+f*30.32,0,9.3-4.8*f,.54,h,'858988',-.13)
  block(460.7+f*3.96,-52+f*30.32,h,9.3-4.8*f,.095,.042,'d1d2c9',-.13)
 }
 for(let j of [-1,1]){
  let x=460.7+j*4.55,X=464.66+j*2.17
  beam([x,-51.8,0],[X,-21.48,10.8],.21,.58,.1,'b4b8b4')
  beam([x,-51.8,0],[X,-21.48,10.8],.077,.09,1.1,'6b767b')
  for(let f=0;f<=1;f+=.05)block(x+(X-x)*f,-51.8+30.32*f,10.8*f,.065,.065,1.1,'667277')
 }
 for(let i=0;i<26;i++){
  let f=(i+.5)/26,[x,y,z]=meet(U,toe,f)
  block(x,y-.24,0,.23,.46,z,'808582',.133)
  glassBox(x,y-.49,0,3.55,.13,z-.23,'274451',.133)
 }
}
owner='共善樓';foldedCampus();owner=''
// Horizontal spacing, glass ratio, glass, slab, jamb and depth of each structural bay.
const profiles={
 '土木水利館':[5.15,.95,'496263','c4b8a6','e8e2d3',1.04],
 '行政二館':[3.93,.85,'34505b','aca492','9f9a8d',.57],
 '語文大樓':[3.48,.79,'3c5357','b3a590','ece4d6',.68],
 '建築館':[4.51,.89,'415860','b6af9d','cac7b9',.81],
 '人文社會館':[4.15,.92,'42646a','914c3d','e5ddce',.65],
 '電子通訊館':[3.42,.88,'45717a','a9664e','d2c9b7',.52],
 '資訊電機館':[4.05,.93,'3e5b60','a78353','d6c4a3',.9],
 '科學與航太館':[4.6,.93,'54777c','aaa69f','d6d4cb',.39],
 '丘逢甲紀念館':[4.48,.98,'587576','986b42','d6c8b3',1.04],
 '體育館':[3.03,.98,'3c5969','97a4a9','bdc7c8',.48],
 '育樂館':[4.6,.95,'394e52','727672','bebcb1',.65],
 '商學大樓':[3.45,.83,'485e68','d7d5ca','eeede5',.53],
 'i-Hub 智慧創新港':[3.13,.81,'354c55','938877','c0b6a8',.6],
 '第一招待所':[3.44,.74,'45564f','bba48e','ded7c6',.55],
 '文華創意中心':[4.54,.96,'496265','858885','bcbeb2',.46],
 '天主教立德中心':[2.3,.52,'625b4d','b79678','eee5d5',.34],
 '車庫':[4.46,.74,'45564f','9a9a8d','e1ded2',.26],
 '校警隊':[3.4,.8,'415462','9d9484','e0d7c4',.32]
}
function elevation(b,put,L,a,x,y,outer){
 const {n,f,h}=b,step=h/f
 const [pitch,ratio,tint,band,pier,deep]=profiles[n]
 const civil=n==='土木水利館',mem=n==='丘逢甲紀念館',aero=n==='科學與航太館',sport=n==='體育館',hall=n==='育樂館',business=n==='商學大樓',tech=n==='資訊電機館',lang=n==='語文大樓',lab=n==='建築館',arts=n==='人文社會館',elec=n==='電子通訊館',shop=n==='文華創意中心'
 if(L<1.02)return
 let count=Math.max(1,Math.round(L/pitch)),w=L/count
 const long=L>11,north=cs(a)>.8,south=cs(a)<-.8
 const topEdge=mem?1.85:sport?1.4:deep+.28
 put(L/2,topEdge*.41,h-.36,L+.23,topEdge,.47,sport?'c6ccd0':pier)
 if(hall&&Math.abs(sn(a))<.45){
  // High auditorium end walls are punctuated by clerestories.
  for(let i=0;i<count;i++){
   let t=w*(i+.5)
   put(t,.1,h-4.5,w*.86,.28,2.76,tint,'glass')
   put(t,.26,h-3.22,w*.96,.16,.125,band)
   put(t-w/2,.45,.09,.34,1.02,h-.19,pier)
   put(t,.17,1,w*.74,.36,2.48,'435052','glass')
  }
  put(L/2,.79,3.55,L,1.84,.22,'a7aca3');return
 }
 for(let j=0;j<f;j++){
  const z=j*step,top=j===f-1,upper=business&&j>5
  let sill=z+step*(shop&&j===0?.035:hall?.15:mem?.19:tech&&j===0?.42:.255)
  let gh=step*(hall?.76:sport?.66:shop?.68:aero?.64:mem?.61:.51)
  if(tech&&j===0)gh=step*.36
  if(civil&&top){gh=step*.54;sill=z+.67}
  if(mem&&top){gh=step*.48;sill=z+1.16}
  let depth=(upper||mem&&top)?1.54:deep
  const rim=(arts||elec)&&j>=2?'cecfc9':mem&&top?'c3b59d':aero&&j<3?'c8c5bb':sport&&j>=3?'b3bdbd':band
  if(arts||elec)put(L/2,.127,z+.06,L,.46,.93,j>1?'d9d8ce':'a35d4a')
  put(L/2,depth*.46,z+.02,L+.05,depth+.12,step*(mem||civil||tech?.195:sport?.28:.129),rim)
  if(tech||mem||arts||elec)put(L/2,.28,sill-.25,L,.67,.24,band)
  if(mem&&top)put(L/2,.84,z+.1,L+.12,1.91,1.02,'b5a890')
  if(upper||lab||lang||hall){
   put(L/2,depth+.06,z+.5,L,.11,.42,upper?'b5b5aa':'868881')
   put(L/2,depth+.07,z+1.03,L,.074,.082,'424846')
  }
  if(sport)put(L/2,.48,sill+gh-.035,L+.15,1.07,.145,'d0d5d3')
  for(let i=0;i<count;i++){
   let t=w*(i+.5),ww=w*ratio
   if(n==='車庫'&&north){
    put(t,.08,.1,w-.3,.26,3.34,'717975')
    for(let m=0;m<13;m++)put(t,.245,.32+.23*m,w-.36,.09,.074,'a7ada7')
    put(t-w*.5,.2,0,.29,.6,h,pier)
    continue
   }
   let o=mem&&top?1.12:.082
   if(aero&&long&&(i>count*.62&&i<count*.87)&&j<5){
    put(t,.22,z+.01,w+.025,.6,step-.018,'d8d5cd')
    if(j===1||j===3)put(t,.55,z+1.15,w*.97,.12,.57,'354247','glass')
    continue
   }
   if(sport&&j>=3&&j<5&&Math.abs(sn(a))>.7){
    put(t,.19,z+.1,w,.43,step,'b5bdbf')
    for(let k=1;k<6;k++)put(t,.44,z+k*step/6,w,.12,.056,'808d90')
    continue
   }
   let color=(i*11+j*7)%9===1?'758789':tint
   put(t,o,sill,ww,.195,gh,color,'glass')
   put(t,o+.097,sill-.073,ww+.08,.32,.116,pier)
   put(t,o+.107,sill+gh,ww+.08,.35,.112,pier)
   const divs=civil&&top?4:mem&&top?3:business||sport||shop?2:long&&w>3.7?4:3
   for(let m=1;m<divs;m++)put(t-ww/2+m*ww/divs,o+.156,sill,.063,.092,gh,sport?'435861':aero?'505857':'b8b6aa')
   if(!sport&&ww>1.55)put(t,o+.172,sill+gh*.7,ww,.094,.07,'a5aba7')
   if(civil&&top||mem&&top){
    for(let m=0;m<divs;m++)put(t-w/2+w*m/divs,o+.31,sill-.1,.135,.75,gh+.3,pier)
   }
   if(civil&&j<4||mem&&!top||lang||arts||elec||tech||hall||shop||lab||upper||sport){
    put(t-w/2,deep*.55,z,civil?.41:mem?.31:shop?.21:sport?.1:.236,deep+.24,step,pier)
   }
   if(hall||lab||lang||upper)put(t-w*.5,depth+.06,z+.22,.072,.094,.83,'484a45')
   if(civil&&j>0&&!top&&(i+j)%3===0||elec&&j>0&&(i+j)%2===0){
    put(t+.27*w,.47,sill-.12,.87,.7,.67,'c7c5b9')
    put(t+.27*w,.84,sill,.68,.058,.43,'7b7d76')
    for(let m=0;m<3;m++)put(t+.27*w,.88,sill+.08+.13*m,.71,.035,.035,'d1cfc2')
   }
   if(shop&&j===0){
    put(t,.45,3.16,w,.37,.61,['5a4e3c','637774','a65a44','544f48'][i%4])
    put(t,.89,3.82,w,2.29,.18,'b4b0a2')
   }
   if(upper&&long)put(t,.76,z+step-.38,w,1.75,.12,'e1e0d9')
   if(business&&long&&j>1&&j<7&&((j===6||j===5)&&i<3||j===4&&i>count-4||j===2&&i===4)){
    put(t,1.05,z+.17,w,1.74,.54,'a36346')
    for(let m of [-.32,0,.32])put(t+w*m,1.36,z+.66,1.58,1.25,.76,'526e36','leaf')
   }
  }
 }
 if((shop||arts||tech||mem||civil)&&long)put(L-.1,deep*.45,.02,.29,deep+.33,h-.37,pier)
 if(sport&&long)for(let j=0;j<6;j++)put(L/2,.64,h-1.07+j*.19,L+.25,1.05,.092,'ced2ce')
}
function roofPlant(b){
 const {n,h,p}=b
 if(n==='理學大樓'||n==='行政二館'||n==='人文社會館'||n==='語文大樓'||n==='建築館'||n==='文華創意中心'||n==='土木水利館'||n==='商學大樓'||n==='科學與航太館'||n==='人言大樓'||n==='忠勤樓'||n==='行政大樓'||n==='學思樓'||n==='育樂館'||n==='體育館'||h<9)return
 let spans=[]
 edges(p,(put,L)=>spans.push([L,put]))
 let [L,put]=spans.sort((a,b)=>b[0]-a[0])[0]
 if(L<12)return
 let slim=n==='文華創意中心',d=slim?2.55:3.25
 for(let i=0;i<Math.min(5,Math.floor(L/6));i++){
  let t=L*.32+i*1.95
  put(t,-d,h+.23,1.55,2.25,.79,'bbbcb6')
  put(t,-d,h+1.03,1.22,1.4,.052,'686f70')
  for(let j=0;j<3;j++)put(t,-d-.44+.44*j,h+1.09,1.1,.065,.026,'acaea7')
 }
}
function sportCover(b){
 let sports=b.s==='sport',w=sports?75:49,d=sports?42.2:67
 let x=sports?218:44,y=sports?-232:-90,height=sports?3.77:1.93
 // Barrel-vault panels share edges rather than stepping.
 for(let i=0;i<38;i++){
  let t=i/19-1,u=(i+1)/19-1,h1=height*(1-t*t),h2=height*(1-u*u)
  let a=Math.atan2(h2-h1,d/38),l=Math.hypot(d/38,h2-h1),Y=y+(u+t)*d/4,z=b.h+.46+(h1+h2)/2
  block(x,Y,z,l+.04,w,.19,i%7===0?'9eacad':'c4c9c7',pi/2,a)
  for(let ix=0;ix<=12;ix++){
   if(sports&&(!(ix>=4&&ix<=8)||i<5||i>=33))continue
   let X=sports?x+(ix-6)*8.42:x+w*(ix/12-.5)
   block(X,Y,z+.17,l+.055,sports?1.62:.153,sports?.39:.11,'e1e3de',pi/2,a)
  }
  for(let side of [-1,1])block(x+side*(w/2-.08),Y,b.h+.22,.22,d/38+.04,z-b.h+.27,'a1aeb0')
  
 }
}
function stadium(b){
 for(let j=0;j<10;j++){
  let y=-104+j*1.04,z=.55+j*.49
  block(277,y,0,92,1.11,z,'adaeaa',-.012)
  for(let k=0;k<8;k++){
   let x=237+k*11.35
   block(x,y-(x-277)*.012,z,9.58,.57,.19,j%3?'a36a54':'925945',-.012)
  }
 }
 block(279,-90,0,35,8,5.7,'9d998b')
 for(let i=-4;i<=4;i++){
  glassBox(279+i*3.76,-85.92,1.25,3.25,.25,2.58,'365360')
  block(279+i*3.76,-85.84,3.92,3.72,.48,.18,'e3dfd1')
 }
 block(279,-90,5.7,36,8.9,.34,'c2c2b7')
 for(let j=0;j<9;j++){
  let x=231.45+j*11.35
  for(let k=0;k<17;k++)block(x,-104.3+k*.63-(x-277)*.012,.29+k*.298,1.24,.65,.32,'d7d4ca')
 }
 for(let k=0;k<52;k++)block(232+k*1.77,-94.03,5.22,.073,.088,1.16,'5b6262')
 for(let h of [5.74,6.35])block(277,-94.03,h,91,.092,.085,'535d5f')
}
function pavilion(b){
 let [x,y]=b.a
 block(x,y,0,9.72,8.8,.38,'b1ac9f')
 for(let dx of [-4,0,4])for(let dy of [-3.3,3.3])block(x+dx,y+dy,.38,.25,.25,3.21,'513c2d')
 for(let dx of [-4,4])block(x+dx,y,.38,.25,.25,3.21,'513c2d')
 for(let dy of [-3.3,3.3]){
  for(let dx of [-2.5,2.5])block(x+dx,y+dy,.55,2.92,.64,.21,'795340')
  block(x,y+dy,3.18,9.4,.26,.36,'76513c')
 }
 block(x,y,3.54,10,8.79,.19,'46494c')
 const top=[x,6.91,y],v=[[-5,-4.4],[5,-4.4],[5,4.4],[-5,4.4]].map(([u,w])=>[x+u,3.69,y+w])
 for(let i=0;i<4;i++)panel([v[i],v[(i+1)%4],top],i%2?'424b50':'4c5454')
 batch('bark',x,y,6.87,.34,.34,.48,'514331')
}

