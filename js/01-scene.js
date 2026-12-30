// 場景、攝影機、陽光與陰影　（原第三版第 87–92 行）
const T=THREE,s=new T.Scene(),cam=new T.PerspectiveCamera(31,1,.45,3400),renderer=new T.WebGLRenderer({antialias:true,alpha:true}),el=renderer.domElement
document.body.append(el);renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
const ambient=new T.HemisphereLight(0xfffaff,0xd4deed,1.53),sun=new T.DirectionalLight(0xffefdc,2.19)
s.add(ambient,sun,sun.target);sun.position.set(-70,495,224);sun.target.position.set(261,0,-58);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-365,right:365,top:355,bottom:-355,far:1200});sun.shadow.mapSize.setScalar(Math.min(4096,renderer.capabilities.maxTextureSize));sun.shadow.normalBias=.09;sun.shadow.bias=-.00008
let seed=2026;function R(){seed=(seed*16807)%2147483647;return seed/2147483647}
const pi=Math.PI,tau=2*pi,cs=Math.cos,sn=Math.sin,V=T.Vector3
