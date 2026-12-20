/* 3D model of the project (Three.js r128). Tap a part to open its video. */
(function(){
const el=document.getElementById('stage'),cap=document.getElementById('cap');
let R;try{R=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){el.innerHTML='<p class="nogl">3D view is not supported on this device. Use the buttons below to watch the videos.</p>';return}
R.setPixelRatio(Math.min(devicePixelRatio,2));el.appendChild(R.domElement);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.1,100),G=new THREE.Group();S.add(G);
S.add(new THREE.HemisphereLight(0xffffff,0x20404c,.95));const dl=new THREE.DirectionalLight(0xffffff,.8);dl.position.set(5,8,4);S.add(dl);
S.add(new THREE.GridHelper(12,24,0x3f7f8c,0x2a5662));
const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.55,metalness:.25},o||{}));
const box=(w,h,d,m,x,y,z,p)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);(p||G).add(o);return o};
const cyl=(r,h,m,x,y,z,p,ax)=>{const g=new THREE.CylinderGeometry(r,r,h,20);if(ax==='z')g.rotateX(Math.PI/2);if(ax==='x')g.rotateZ(Math.PI/2);const o=new THREE.Mesh(g,m);o.position.set(x,y,z);(p||G).add(o);return o};
const INFO={};
const part=(k,n,d)=>{const g=new THREE.Group();g.userData.part=k;G.add(g);INFO[k]={g,n,d};return g};
const grey=M(0x8a979c),dark=M(0x1c2328,{roughness:.8});
box(4,.18,1.6,M(0x33434b),0,.55,0);
const wheels=[];
[[1.3,.9],[1.3,-.9],[-1.3,.9],[-1.3,-.9]].forEach(([x,z])=>{const w=cyl(.38,.2,dark,x,.38,z,G,'z'),sp=M(0xb9c4c8);w.add(new THREE.Mesh(new THREE.BoxGeometry(.7,.05,.22),sp),new THREE.Mesh(new THREE.BoxGeometry(.05,.7,.22),sp));wheels.push(w)});
// solar
const sg=part('solar','Solar panel','Tap to watch its video.');
const cv=document.createElement('canvas');cv.width=256;cv.height=160;const x=cv.getContext('2d');x.fillStyle='#143a78';x.fillRect(0,0,256,160);x.strokeStyle='#6f95d6';x.lineWidth=2;
for(let i=0;i<=6;i++){x.beginPath();x.moveTo(i*256/6,0);x.lineTo(i*256/6,160);x.stroke()}
for(let i=0;i<=4;i++){x.beginPath();x.moveTo(0,i*40);x.lineTo(256,i*40);x.stroke()}
box(2.5,.05,1.5,M(0xffffff,{map:new THREE.CanvasTexture(cv),roughness:.3,metalness:.5,transparent:true,opacity:.9}),-.2,1.55,0,sg);
[[-1.3,.65],[-1.3,-.65],[.9,.65],[.9,-.65]].forEach(([a,b])=>cyl(.03,.9,grey,a,1.09,b,sg));
// wind
const wg=part('wind','Wind turbine','Tap to watch its video.');
cyl(.04,1.2,grey,-1.85,1.15,0,wg);
const rotor=new THREE.Group();rotor.position.set(-1.75,1.75,0);wg.add(rotor);
rotor.add(new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.22,16).rotateZ(Math.PI/2),M(0xdfe6e8)));
for(let k=0;k<3;k++){const p=new THREE.Group();p.rotation.x=k*Math.PI*2/3;rotor.add(p);box(.03,.7,.14,M(0xf5f7f8),0,.42,0,p)}
// dynamo
const dg=part('dynamo','Wheel dynamo','Tap to watch its video.');
cyl(.1,.26,M(0xd9a21b,{metalness:.6}),-1.78,.38,.9,dg,'z');box(.05,.3,.05,grey,-1.78,.55,.9,dg);
// suspension
const ug=part('susp','Regenerative suspension','Tap to watch its video.');
[.62,-.62].forEach(z=>{cyl(.03,.7,grey,1.3,.95,z,ug);for(let i=0;i<6;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.1,.022,8,20).rotateX(Math.PI/2),M(0xe05a3a));t.position.set(1.3,.68+i*.1,z);ug.add(t)}});
// batteries
[['b1','Battery 1 (12 V)',-.5],['b2','Battery 2 (12 V)',.5]].forEach(([k,n,z])=>{const g=part(k,n,'Charged by its own independent charging stage, so the two batteries are never connected directly.');
 box(.9,.34,.5,M(0x1d4e89),.2,.81,z,g);box(.9,.02,.12,M(0xf2a900),.2,.99,z,g);cyl(.04,.05,M(0xcc2b2b),-.1,1.01,z-.15,g);cyl(.04,.05,dark,-.1,1.01,z+.15,g)});
// control unit
const cg=part('ctrl','Control unit (ESP32)','Opening the full working demo.');
box(.8,.5,.6,M(0x1f7a4d),-.85,.89,0,cg);box(.3,.04,.3,dark,-.85,1.16,0,cg);
const lc=document.createElement('canvas');lc.width=256;lc.height=80;const lx=lc.getContext('2d');lx.fillStyle='#a8d672';lx.fillRect(0,0,256,80);lx.fillStyle='#16300f';lx.font='bold 26px monospace';lx.fillText('ESP32 MONITOR',14,34);lx.fillText('B1 OK   B2 OK',14,66);
const lcd=new THREE.Mesh(new THREE.PlaneGeometry(.58,.18),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(lc)}));lcd.position.set(-.85,.99,.302);cg.add(lcd);
[[0x44ff77,-.1],[0xffc400,0],[0xff4444,.1]].forEach(([c,dx])=>{const l=new THREE.Mesh(new THREE.SphereGeometry(.026,10,10),M(c,{emissive:c}));l.position.set(-.85+dx,.76,.31);cg.add(l)});
const ring=new THREE.Mesh(new THREE.TorusGeometry(.7,.02,8,40).rotateX(Math.PI/2),M(0xf2a900,{emissive:0xf2a900}));ring.position.set(-.85,.66,0);cg.add(ring);
const tc=document.createElement('canvas');tc.width=256;tc.height=64;const tx=tc.getContext('2d');tx.fillStyle='#f2a900';tx.fillRect(0,0,256,64);tx.fillStyle='#1b1300';tx.font='bold 28px sans-serif';tx.textAlign='center';tx.fillText('Tap to watch',128,42);
const tag=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(tc)}));tag.scale.set(1.1,.28,1);tag.position.set(-.85,1.38,0);cg.add(tag);
// wires
const wire=(c,p)=>G.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(p.map(a=>new THREE.Vector3(...a))),new THREE.LineBasicMaterial({color:c})));
wire(0xf2a900,[[-1.85,.64,0],[-1.25,.66,0]]);wire(0xf2a900,[[-1.78,.64,.9],[-1.78,.66,.4],[-1.25,.66,.2]]);
wire(0xf2a900,[[1.3,.64,.62],[1.3,.66,.3],[-.45,.66,.2]]);wire(0xf2a900,[[-1.3,.64,.65],[-1.3,.66,.3],[-1.25,.66,.3]]);
wire(0x5cc0c9,[[-.45,.8,-.15],[-.25,.8,-.5]]);wire(0x5cc0c9,[[-.45,.8,.15],[-.25,.8,.5]]);
// orbit
let ry=.7,rx=.36,dist=8,auto=!reduce;const tgt=new THREE.Vector3(0,.9,0);
const place=()=>{cam.position.set(tgt.x+dist*Math.cos(rx)*Math.sin(ry),tgt.y+dist*Math.sin(rx),tgt.z+dist*Math.cos(rx)*Math.cos(ry));cam.lookAt(tgt)};
const ptr=new Map();let moved=0,pd=0;const cvs=R.domElement;
cvs.addEventListener('pointerdown',e=>{cvs.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);moved=0;auto=false;if(ptr.size===2){const [a,b]=[...ptr.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}});
cvs.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(!p)return;
 if(ptr.size===1){const dx=e.clientX-p[0],dy=e.clientY-p[1];ry-=dx*.008;rx=Math.max(.05,Math.min(1.4,rx+dy*.006));moved+=Math.abs(dx)+Math.abs(dy)}
 ptr.set(e.pointerId,[e.clientX,e.clientY]);
 if(ptr.size===2){const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);dist=Math.max(3.5,Math.min(12,dist*pd/d));pd=d;moved+=10}});
const up=e=>{const was=ptr.has(e.pointerId);ptr.delete(e.pointerId);if(was&&e.type==='pointerup'&&ptr.size===0&&moved<6)pick(e.clientX,e.clientY)};
cvs.addEventListener('pointerup',up);cvs.addEventListener('pointercancel',up);
cvs.addEventListener('wheel',e=>{e.preventDefault();dist=Math.max(3.5,Math.min(12,dist*(1+e.deltaY*.001)));auto=false},{passive:false});
// picking
const ray=new THREE.Raycaster();let sel=null;
function pick(cx,cy){const r=cvs.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((cx-r.left)/r.width*2-1,-((cy-r.top)/r.height)*2+1),cam);
 for(const h of ray.intersectObjects(G.children,true)){let o=h.object;while(o&&!o.userData.part)o=o.parent;if(o){choose(o.userData.part);return}}}
function choose(k){const i=INFO[k];if(sel)S.remove(sel);sel=new THREE.BoxHelper(i.g,0xf2a900);S.add(sel);
 cap.innerHTML='<b></b> <span></span>';cap.firstChild.textContent=i.n;cap.lastChild.textContent=i.d;openVideo(k)}
function size(){const w=el.clientWidth,h=el.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
new ResizeObserver(size).observe(el);size();
let t=0;(function loop(){requestAnimationFrame(loop);t+=.03;
 if(!reduce){wheels.forEach(w=>w.rotation.z-=.03);rotor.rotation.x+=.07;const s=1+.06*Math.sin(t*2);ring.scale.set(s,1,s);tag.position.y=1.38+.03*Math.sin(t*2);if(auto)ry+=.0035}
 place();if(sel)sel.update();R.render(S,cam)})();
})();
