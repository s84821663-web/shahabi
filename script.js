
// محصولات: g = 'w' زنانه، 'm' مردانه
const P=[
{shape:'aviator',color:'#1b1b1d',g:'',price:'',code:''},
{shape:'round',color:'#1b1b1d',g:'',price:'',code:''},
{shape:'aviator',color:'#b59552',g:'',price:'',code:''},
{shape:'round',color:'#b59552',g:'',price:'',code:''}];
const T={
fa:{newT:'محصولات جدید',b1:'طراحی‌شده برای هر لحظه',slogan:'دنیا را با استایل ببین',sub:'عینک آفتابی برای هر روز شما',shop:'مشاهده محصولات',f1:'واردات مستقیم',f2:'فروش عمده',f3:'ارسال سراسری',name:'عینک شهابی',cartT:'سبد خرید',cartEmpty:'سبد خرید خالی است.',del:'حذف',cat:'دسته‌بندی',all:'همه',w:'زنانه',m:'مردانه',empty:'هنوز محصولی در این دسته ثبت نشده.',close:'بستن',call:'تماس با ما',about:'درباره ما',aboutText:'وارد کننده مستقیم از چین، فروش به صورت عمده و ارسال به سراسر کشور.',theme:'تغییر حالت روشن / تاریک',lang:'English',drag:'برای دیدن از هر طرف، عینک را با انگشت بچرخانید.',add:'افزودن به سبد خرید',order:'این کد را به شماره زیر ارسال کنید، همراه رنگ مورد نظر و عکس خود عینک.',item:'عینک آفتابی مدل',price:'قیمت',soon:'به‌زودی اعلام می‌شود',code:'کد محصول'},
en:{newT:'New arrivals',b1:'Designed for every moment',slogan:'See the world in style',sub:'Sunglasses for your every day',shop:'Shop now',f1:'Direct import',f2:'Wholesale',f3:'Nationwide shipping',name:'Shahabi Eyewear',cartT:'Cart',cartEmpty:'Your cart is empty.',del:'Remove',cat:'Categories',all:'All',w:'Women',m:'Men',empty:'No products in this category yet.',close:'Close',call:'Contact us',about:'About us',aboutText:'Direct importer from China. Wholesale sales and shipping across the country.',theme:'Light / dark mode',lang:'فارسی',drag:'Drag the glasses to view them from any side.',add:'Add to cart',order:'Send this code to the number below, with your preferred color and a photo of the glasses.',item:'Sunglasses model',price:'Price',soon:'coming soon',code:'Product code'}};
const $=id=>document.getElementById(id),root=document.documentElement;
let lang='fa',cat='all',cur=0,favOnly=false,favs=[];
try{const f=JSON.parse(localStorage.getItem('favs'));if(Array.isArray(f))favs=f}catch(e){}
const norm=t=>t.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[,٬]/g,'').toLowerCase().trim();
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let r,scene,cam,g,rx=.15,ry=-.5,thumbs=[];
function model(p){
  g.children.forEach(o=>o.geometry.dispose());g.clear();
  const V=(x,y,z)=>new THREE.Vector3(x,y,z);
  const fm=new THREE.MeshStandardMaterial({color:p.color,metalness:.7,roughness:.3});
  const lm=new THREE.MeshStandardMaterial({color:'#15191c',metalness:.6,roughness:.08,transparent:true,opacity:.85,side:THREE.DoubleSide});
  const tube=(pts,closed,w)=>g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,closed),100,w,10,closed),fm));
  for(const s of [-1,1]){
    const pts=[];
    for(let i=0;i<48;i++){const a=i/48*Math.PI*2,q=Math.sin(a);pts.push(new THREE.Vector2(Math.cos(a),q*.85*(p.shape==='aviator'&&q<0?1.25:1)))}
    const l=new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(pts)),lm);l.position.x=s*1.22;g.add(l);
    tube(pts.map(v=>V(v.x+s*1.22,v.y,0)),true,.055);
    tube([V(s*2.2,.25,0),V(s*2.38,.3,-.3),V(s*2.38,.22,-2.4),V(s*2.32,-.4,-3)],false,.055);
  }
  tube([V(-.28,.3,0),V(0,.52,.1),V(.28,.3,0)],false,.05);
  if(p.shape==='aviator')tube([V(-.7,.82,0),V(0,.9,.05),V(.7,.82,0)],false,.04);
}
function draw(){g.rotation.set(rx,ry,0);r.render(scene,cam)}
function size(w,h){r.setSize(w,h);cam.aspect=w/h;cam.position.z=Math.max(9,12/cam.aspect);cam.updateProjectionMatrix()}
try{
  scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(35,1,.1,100);
  r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setPixelRatio(Math.min(devicePixelRatio,2));
  scene.add(new THREE.HemisphereLight(0xffffff,0x444444,1.1));
  const d=new THREE.DirectionalLight(0xffffff,.9);d.position.set(3,4,5);scene.add(d);
  g=new THREE.Group();g.position.z=1;scene.add(g);
  size(320,240);
  thumbs=P.map(p=>{model(p);draw();return r.domElement.toDataURL()});
  $('stage').appendChild(r.domElement);
}catch(e){r=null;$('stage').textContent='3D در این دستگاه در دسترس نیست.'}
let last=null;
$('stage').onpointerdown=e=>{last=[e.clientX,e.clientY];$('stage').setPointerCapture(e.pointerId)};
$('stage').onpointermove=e=>{if(!last||!r)return;ry+=(e.clientX-last[0])*.01;rx+=(e.clientY-last[1])*.008;last=[e.clientX,e.clientY];draw()};
$('stage').onpointerup=$('stage').onpointercancel=()=>last=null;
const pname=i=>T[lang].item+' '+(i+1);
function info(){const p=P[cur];$('pname').textContent=pname(cur);$('price').textContent=T[lang].price+': '+(p.price||T[lang].soon)}
function show(){
  const t=T[lang];root.lang=lang;root.dir=lang==='fa'?'rtl':'ltr';
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t[e.dataset.i]);
  $('cats').textContent='';
  ['all','w','m'].forEach(k=>{const b=document.createElement('button');b.textContent=t[k];b.setAttribute('aria-pressed',k===cat);b.onclick=()=>{cat=k;show()};$('cats').appendChild(b)});
  $('grid').textContent='';
  P.forEach((p,i)=>{
    if(cat!=='all'&&p.g!==cat)return;
    if(favOnly&&!favs.includes(i))return;
    if(!norm(pname(i)+' '+p.code+' '+p.price).includes(norm($('q').value)))return;
    const b=document.createElement('button'),im=document.createElement('img'),s=document.createElement('div');
    b.className='p';im.src=thumbs[i]||'';im.alt='';s.style.whiteSpace='pre-line';s.textContent=pname(i)+'\n'+T[lang].price+': '+(p.price||T[lang].soon);b.append(im,s);
    b.onclick=()=>{cur=i;setQty(1);info();syncFav();$('prod').showModal();if(r){rx=.15;ry=-.5;model(p);size($('stage').clientWidth,260);draw()}};
    $('grid').appendChild(b);
  });
  $('empty').hidden=!!$('grid').children.length;
  if(favOnly||$('q').value)$('empty').textContent='محصولی پیدا نشد.';
  drawCart();
}
$('catBtn').onclick=()=>{const c=$('cats');c.hidden=!c.hidden;$('catBtn').setAttribute('aria-expanded',!c.hidden)};
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>$(b.dataset.open).showModal());
document.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
let cart=[];
try{const s=JSON.parse(localStorage.getItem('cart'));if(Array.isArray(s))cart=s.filter(i=>P[i])}catch(e){}
function drawCart(){
  const u=$('cart');u.textContent=cart.length?'':T[lang].cartEmpty;
  [...new Set(cart)].forEach(i=>{
    const li=document.createElement('li'),s=document.createElement('span'),b=document.createElement('button');
    s.textContent=pname(i)+(P[i].code?' ('+P[i].code+')':'')+' × '+cart.filter(x=>x===i).length;b.textContent=T[lang].del;
    b.onclick=()=>{cart=cart.filter(x=>x!==i);save('cart',JSON.stringify(cart));drawCart()};
    li.append(s,b);u.appendChild(li);
  });
}
let qty=1;
function setQty(n){qty=Math.max(1,Math.min(99,n));$('num').textContent=qty}
$('minus').onclick=()=>setQty(qty-1);$('plus').onclick=()=>setQty(qty+1);
$('add').onclick=()=>{cart.push(...Array(qty).fill(cur));save('cart',JSON.stringify(cart));drawCart();$('code').textContent=T[lang].code+': '+(P[cur].code||T[lang].soon)+' × '+qty;$('prod').close();$('order').showModal()};
let gx=50,gy=40,grab=null;
function place(){const e=$('gl').style;e.width=$('gs').value+'%';e.left=gx+'%';e.top=gy+'%';e.transform='translate(-50%,-50%) rotate('+$('ga').value+'deg)'}
$('tryBtn').onclick=()=>{
  if(!r){$('tryBtn').textContent='روی این دستگاه در دسترس نیست';return}
  model(P[cur]);$('gw').value=$('gp').value=0;turn();
  place();$('prod').close();$('try').showModal();
};
$('selfie').onchange=e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{$('me').src=rd.result;$('face').hidden=false;gx=50;gy=40;place()};rd.readAsDataURL(f)};
$('gs').oninput=$('ga').oninput=place;
function turn(){
  const yaw=$('gw').value/100;
  g.children[2].visible=yaw>.15;g.children[5].visible=yaw<-.15;
  const a=rx,b=ry;rx=$('gp').value/100;ry=yaw;size(600,300);draw();$('gl').src=r.domElement.toDataURL();rx=a;ry=b;
}
$('gw').oninput=$('gp').oninput=turn;
$('face').onpointerdown=e=>{e.preventDefault();grab=[e.clientX,e.clientY];$('face').setPointerCapture(e.pointerId)};
$('face').onpointermove=e=>{if(!grab)return;const f=$('face');gx+=(e.clientX-grab[0])/f.clientWidth*100;gy+=(e.clientY-grab[1])/f.clientHeight*100;grab=[e.clientX,e.clientY];place()};
$('face').onpointerup=$('face').onpointercancel=()=>grab=null;
const MP='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
let detector,stream,frame,ar,session=0;
async function getDetector(){
  if(detector)return detector;
  const v=await import(MP+'/vision_bundle.mjs'),files=await v.FilesetResolver.forVisionTasks(MP+'/wasm');
  let url='face_landmarker.task';
  try{if(!(await fetch(url,{method:'HEAD'})).ok)throw 0}catch(e){url='https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task'}
  return detector=await v.FaceLandmarker.createFromOptions(files,{baseOptions:{modelAssetPath:url},runningMode:'VIDEO',numFaces:1});
}
function stopLive(){session++;cancelAnimationFrame(frame);if(stream)stream.getTracks().forEach(t=>t.stop());stream=null}
$('live').addEventListener('close',stopLive);
$('liveBtn').onclick=async()=>{
  $('prod').close();$('live').showModal();
  const msg=t=>$('lmsg').textContent=t,id=++session,video=$('cam');
  if(!r)return msg('نمایش سه‌بعدی روی این دستگاه در دسترس نیست.');
  const fallback=()=>{if(id!==session)return;stopLive();$('live').close();$('tryBtn').click()};
  msg('در حال باز کردن دوربین...');
  try{
    const st=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'}});
    if(id!==session)return st.getTracks().forEach(t=>t.stop());
    stream=st;video.srcObject=st;await video.play();
  }catch(e){return fallback()}
  msg('در حال آماده‌سازی تشخیص صورت...');
  let det;
  try{det=await Promise.race([getDetector(),new Promise((_,no)=>setTimeout(no,20000))])}catch(e){return fallback()}
  if(id!==session)return;
  if(!ar){ar=new THREE.WebGLRenderer({antialias:true,alpha:true});$('ar').appendChild(ar.domElement)}
  const W=video.videoWidth,H=video.videoHeight;ar.setSize(W,H,false);
  const sc=new THREE.Scene(),oc=new THREE.OrthographicCamera(-W/2,W/2,H/2,-H/2,-5000,5000);
  sc.add(new THREE.HemisphereLight(0xffffff,0x444444,1.1));
  const dl=new THREE.DirectionalLight(0xffffff,.8);dl.position.set(3,4,5);sc.add(dl);
  model(P[cur]);const head=g.clone();head.position.set(0,0,0);head.rotation.set(0,0,0);
  const hide=new THREE.Mesh(new THREE.SphereGeometry(1,32,24),new THREE.MeshBasicMaterial({colorWrite:false}));
  hide.scale.set(2.15,3,2.2);hide.position.set(0,-.6,-2.5);hide.renderOrder=-1;head.add(hide);sc.add(head);
  msg('صورتت رو روبه‌روی دوربین بگیر. تصویر جایی ارسال نمی‌شه.');
  (function tick(){
    if(id!==session)return;
    const f=det.detectForVideo(video,performance.now()).faceLandmarks[0];
    head.visible=!!f;
    if(f){
      const v=i=>new THREE.Vector3((f[i].x-.5)*W,(.5-f[i].y)*H,-f[i].z*W);
      const x=v(356).sub(v(127)),k=x.length()/4.7;x.normalize();
      const y=v(10).sub(v(152));y.addScaledVector(x,-y.dot(x)).normalize();
      const z=new THREE.Vector3().crossVectors(x,y);
      head.setRotationFromMatrix(new THREE.Matrix4().makeBasis(x,y,z));
      head.scale.setScalar(k);head.position.copy(v(168)).addScaledVector(z,.3*k);
    }
    ar.render(sc,oc);frame=requestAnimationFrame(tick);
  })();
};
function syncFav(){const on=favs.includes(cur);$('fav').textContent=on?'♥ در علاقه‌مندی‌هاست':'♡ افزودن به علاقه‌مندی‌ها';$('fav').setAttribute('aria-pressed',on)}
$('fav').onclick=()=>{favs=favs.includes(cur)?favs.filter(x=>x!==cur):[...favs,cur];save('favs',JSON.stringify(favs));syncFav();show()};
$('q').oninput=show;
$('favBtn').onclick=()=>{favOnly=!favOnly;$('favBtn').setAttribute('aria-pressed',favOnly);show()};
show();
