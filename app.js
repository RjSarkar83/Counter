import * as THREE from './three.js';
import originalCatalogue from './original-catalogue.js';
import {mergeGeometries} from './geometry-utils.js';
import {buildStudioCGIEenv,createCGIMaterialMaps,createArtVisionOwlMascot} from './owl-mascot-3d.js?v=owl-cgi-08';
const isCompactDevice=matchMedia('(pointer:coarse)').matches||innerWidth<900;
let targetFPS=isCompactDevice?30:60, frameStamp=0, backgroundStamp=0, appPaused=false;

const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const data=[{name:'Advertising',tag:'Visibility, with intention.',services:['Advertising & Marketing Design','Corporate Communication','Digital Design'],products:['Pole / fabric banner','Paper printing','LED video display']},{name:'Branding',tag:'An identity that lives everywhere.',services:['Brand Strategy & Identity','Retail Branding Systems','Signage & Wayfinding','Architectural Branding','Arch Gates & Entrance Systems','Institutional & Wayfinding','Menu & F&B Branding','Fleet & Specialized'],products:['ACP signage','Matt ACP arch gate','Direction mascot','Double-sided lightbox','360° pylon','Vehicle branding']},{name:'Creative',tag:'Culture meets imagination.',services:['Religious & Cultural Design','Bengali Traditional Art & Festive Culture','Award & Recognition Design','Vector Art & Illustration','AI-Assisted Creative Workflow'],products:['Canvas vector art','Wall art & canvas']},{name:'Designing',tag:'Experiences, thoughtfully shaped.',services:['Visual Merchandising','POSM & Display Solutions','Exhibition & Event Design','Interior & Experience Design','Corporate Gifting & Merchandise','Production Design','Visualization & Mockups'],products:['Window display','SEG fabric lightbox','Roll-up standee','FMCG product kiosk','Exhibition stall']},{name:'Execution',tag:'Precision, from file to finish.',services:['CNC, Laser & Fabrication','Print Production','Packaging Solutions','Photography & Videography','Site Survey, Recce & Execution'],products:['Acrylic lettering','Laser-cut samples','Print & finish library','Packaging prototypes','Material sample kit']}];
data[0].products=['Banner (Pole / Fabric)','Paper Printing Designs','Video Advertisement LED Display'];
data[1].products=['ACP Cladding Signage','Arch Gate — Matt ACP Indian Entry','Owl Direction Mascot','Round Double-Sided Translite Box','Totem — 360° Division Pylon','Vehicle Branding / Advertising Campaign'];
data[2].products=['Canvas Vector Art','Wall Art & Canvas'];
data[3].products=['Sale & Offer Window Display','Backlight Fabric (SEG Lightbox)','Offer Standee (Roll-up)','FMCG Product Kiosk','Canopy Design','Event/Exhibition Stall & Digital Assets'];
data[4].products=['Acrylic Letters (3D)','CNC & Laser Cutting','Large Format Printer','Acrylic 3D Letters Monument'];
data.forEach((division,i)=>{const original=originalCatalogue.divisions[i];division.tag=original.tag;division.services=original.services.map(s=>s.title);division.serviceDetails=original.services;});
let selected=0, filter=-1;
$('#divisions').innerHTML=data.map((d,i)=>`<button class="division ${i===0?'selected':''}" data-id="${i}"><span class="letter">${'ABCDE'[i]}</span><span><strong>${d.name}</strong><small>${d.services.length} services · ${d.products.length} products</small></span><span class="arrow">↗</span></button>`).join('');
function tab(id){$$('.tab').forEach(e=>e.classList.toggle('active',e.id===id));$$('nav button').forEach(e=>e.classList.toggle('active',e.dataset.tab===id));if(id==='studio')resize();syncRenderPause();}
$$('nav button').forEach(b=>b.onclick=()=>tab(b.dataset.tab));
function select(i){selected=i;$$('.division').forEach((e,n)=>e.classList.toggle('selected',n===i));$('#explore').innerHTML=`Explore ${data[i].name} <span>↗</span>`;}
$$('.division').forEach(b=>b.onclick=()=>select(+b.dataset.id));
$('#filters').innerHTML=['All divisions',...data.map(d=>d.name)].map((n,i)=>`<button data-filter="${i-1}" class="${i===0?'selected':''}">${n}</button>`).join('');
function cards(){const q=$('#search').value.toLowerCase();$('#cards').innerHTML=data.flatMap((d,i)=>filter!==-1&&filter!==i?[]:d.services.filter(s=>(s+' '+d.name+' '+d.products.join(' ')).toLowerCase().includes(q)).map((s,j)=>`<article class="service-card"><span class="eyebrow">${'ABCDE'[i]} / ${d.name.toUpperCase()} · ${String(j+1).padStart(2,'0')}</span><h3>${s}</h3><p>${d.tag}</p><ul class="service-detail-items">${(d.serviceDetails.find(v=>v.title===s)?.items||[]).map(item=>`<li>${item}</li>`).join('')}</ul><div class="product-tags">${d.products.slice(j%3,j%3+2).map(p=>`<span>${p}</span>`).join('')}</div></article>`)).join('')||'<p>No matches. Try another service or product.</p>';}
function setFilter(i){filter=i;$$('#filters button').forEach(e=>e.classList.toggle('selected',+e.dataset.filter===i));cards();}
$$('#filters button').forEach(b=>b.onclick=()=>setFilter(+b.dataset.filter));$('#search').oninput=cards;cards();$('#explore').onclick=()=>{setFilter(selected);tab('services');};
const download=(text,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);};
$('#brief').onclick=()=>$('#modal').showModal();$('#close').onclick=()=>$('#modal').close();$('#projectForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);download(`ARTVISION — PROJECT BRIEF\n\nClient: ${f.get('name')}\n\n${f.get('message')}\n\nPreferred division: ${data[selected].name}\nConcept: Infinity Atelier`, 'ArtVision-project-brief.txt');};
const triggerConceptBrief=()=>download('ARTVISION / INFINITY ATELIER — CONCEPT 02\n\n=== 01 · COUNTER ARCHITECTURE SPECS ===\nMain countertop: 3200 W x 1050 D x 1050 H mm.\nOverall halo envelope: 3544 W x 1164 D x 2400 H mm (bevels included).\nPlinth base: 3040 W x 820 D x 120 H mm.\nFive circular division islands (A–E): Ø1360 mm · pedestal top 613 mm · frame height 1843 mm.\nTable drawers (01–05): Stationery, Brand Kit, Portfolio, Blueprints, Dispatch.\nMaterials: powder-coated steel structure; satin metal finish; engineered stone worktop; removable clear vitrines.\n\n=== 02 · OWL MASCOT PRODUCTION SPECS ===\nWall-Mounted Edition (after_night_led_halo.png): 48.0" x 31.25" (1219.2 x 793.8 mm) · ~52 mm depth · 19.7 kg/pc.\nInteractive 3D Showcase Edition: 60" (1524 x 992 mm) on Ø1065 mm turntable (+305 mm / 1 ft hover).\n3-Mascot Sheet Buy (8x4 ft = 32.04 sf): 1x Silver ACP 3mm + 1x Black Acrylic 8mm + 1x Clear Halo 10mm + 3 Cut Pieces (Black 3mm 68"x12", Mirror Gold 3mm 32"x22", Ruby Red 3mm 22"x19") + White Eye Dots offcut (11"x3").\nLED: 3000K 12V IP65 COB (8 mm, 12W/m) — 4.1 m/pc (12.3 m x3, 49W) + 60W MeanWell PSU + 4x M6x25 SS-304 standoffs.\nCritical rules: Neutral-cure silicone + 3M VHB ONLY on Mirror Gold; 0°/180° ACP grain lock; -4 mm Clear Halo inset.\nFull 9-Plate PDF: AV_Owl_9Plate_Masterpiece_Lookbook.pdf\n\nNOT FOR FABRICATION. Obtain measured site survey & engineered review before manufacture.\n\nProduct catalogue: all 21 original product names.\n\n'+data.map(d=>d.name+'\n'+d.services.join('\n')+'\nSamples: '+d.products.join(', ')).join('\n\n'),'ArtVision-Infinity-Concept.txt');
['#download','#download-bottom'].forEach(sel=>{const btn=$(sel);if(btn)btn.onclick=triggerConceptBrief;});
const showSpecToast=(msg)=>{let t=$('#av-spec-toast');if(!t){t=document.createElement('div');t.id='av-spec-toast';t.className='av-spec-toast';document.body.appendChild(t);}t.textContent=msg;t.classList.add('show');clearTimeout(t._tid);t._tid=setTimeout(()=>t.classList.remove('show'),2600);};
const triggerMascotPdfDownload=async(e)=>{const pdfUrl='AV_Owl_9Plate_Masterpiece_Lookbook.pdf';const fname='AV_Owl_9Plate_Masterpiece_Lookbook.pdf';if(!window.fetch)return;e.preventDefault();showSpecToast('Downloading Mascot Production Guideline PDF…');try{const res=await fetch(pdfUrl);if(!res.ok)throw new Error('HTTP '+res.status);const blob=await res.blob();const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=fname;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);showSpecToast('Downloaded: '+fname);}catch(_err){const a=document.createElement('a');a.href=pdfUrl;a.download=fname;a.target='_blank';a.rel='noopener';a.click();}};
['#download-mascot-pdf','#download-mascot-pdf-bottom'].forEach(sel=>{const a=$(sel);if(a)a.addEventListener('click',triggerMascotPdfDownload);});
$$('[data-spec-view]').forEach(btn=>{btn.addEventListener('click',()=>{const v=btn.dataset.specView;$$('[data-spec-view]').forEach(b=>{const on=b===btn;b.classList.toggle('active',on);b.setAttribute('aria-selected',String(on));});const c=$('#av-spec-counter'),m=$('#av-spec-mascot');if(c)c.hidden=(v==='mascot');if(m)m.hidden=(v==='counter');});});
const host=$('#viewport'),scene=new THREE.Scene();scene.background=new THREE.Color('#eceff2');scene.fog=new THREE.Fog('#eceff2',15,35);
const camera=new THREE.PerspectiveCamera(35,1,.1,100);let renderer;try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});}catch(err){const ld=$('#loading');if(ld)ld.innerHTML='<div style="max-width:380px;padding:20px;text-align:center;line-height:1.5"><b>WebGL 3D Unavailable</b><br><small>Please enable hardware acceleration or open in Chrome, Safari, Edge, or Firefox.</small></div>';throw err;}renderer.setPixelRatio(Math.min(devicePixelRatio||1,isCompactDevice?2.0:2.5));const _maxAniso=Math.min(16,renderer.capabilities.getMaxAnisotropy?.()||8);renderer.shadowMap.enabled=!isCompactDevice;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.3;host.appendChild(renderer.domElement);$('#loading').remove();
scene.add(new THREE.HemisphereLight(0xffffff,0x7a826c,2.4));const key=new THREE.DirectionalLight(0xfff1d8,4);key.position.set(-3,7,4);key.castShadow=true;key.shadow.mapSize.set(isCompactDevice?1024:2048,isCompactDevice?1024:2048);Object.assign(key.shadow.camera,{left:-8.5,right:8.5,top:8.5,bottom:-8.5,near:1,far:42});key.shadow.bias=-.00055;key.shadow.normalBias=.018;scene.add(key);const fill=new THREE.DirectionalLight(0xffffff,1.5);fill.position.set(5,4,-2);scene.add(fill);
const metal=new THREE.MeshStandardMaterial({color:0xb7a07a,metalness:.7,roughness:.32}), dark=new THREE.MeshStandardMaterial({color:0x282e28,metalness:.4,roughness:.4}),stone=new THREE.MeshStandardMaterial({color:0xd6d5c3,roughness:.45}), glow=new THREE.MeshStandardMaterial({color:0xffe5af,emissive:0xffd797,emissiveIntensity:1.5}),glass=new THREE.MeshPhysicalMaterial({color:0xe7efe4,transparent:true,opacity:.12,roughness:.1,metalness:.1,depthWrite:false,side:THREE.DoubleSide}), accent=new THREE.MeshStandardMaterial({color:0x9aaa85,metalness:.2,roughness:.55});
const model=new THREE.Group();scene.add(model);
function box(w,h,d,mat,x=0,y=0,z=0,parent=model){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;}
function cyl(r,h,mat,x,y,z,parent=model){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,64),mat);m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m;}
function ring(rx,rz,y,width,mat,parent=model){const shape=new THREE.Shape();shape.absellipse(0,0,rx,rz,0,Math.PI*2,false,0);const hole=new THREE.Path();hole.absellipse(0,0,rx-width,rz-width,0,Math.PI*2,true,0);shape.holes.push(hole);const m=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:.07,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:3,curveSegments:100}),mat);m.rotation.x=-Math.PI/2;m.position.y=y;parent.add(m);m.castShadow=true;return m;}
function text(label,w,h,x,y,z,color='#d8c39b',parent=model){const aspect=Math.max(0.5,Math.min(14,w/Math.max(0.01,h)));const ch=512;const cw=Math.max(512,Math.min(2048,Math.round(ch*aspect)));const c=document.createElement('canvas');c.width=cw;c.height=ch;const cx=c.getContext('2d');cx.clearRect(0,0,cw,ch);cx.textAlign='center';cx.textBaseline='middle';let fs=Math.round(ch*0.64);cx.font=`800 ${fs}px -apple-system,BlinkMacSystemFont,"Inter","Segoe UI",Arial,sans-serif`;const mw=cx.measureText(String(label)).width||1;if(mw>cw*0.90){fs=Math.max(24,Math.floor(fs*(cw*0.90)/mw));cx.font=`800 ${fs}px -apple-system,BlinkMacSystemFont,"Inter","Segoe UI",Arial,sans-serif`;}const isDark=(color==='#17212f'||color==='#111827'||color==='#0f172a');if(!isDark){cx.lineJoin='round';cx.lineWidth=Math.max(4,fs*0.06);cx.strokeStyle='rgba(8,12,20,0.34)';cx.strokeText(label,cw/2,ch/2);}cx.fillStyle=color;cx.fillText(label,cw/2,ch/2);const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=_maxAniso;tex.generateMipmaps=true;tex.minFilter=THREE.LinearMipmapLinearFilter;tex.magFilter=THREE.LinearFilter;tex.needsUpdate=true;const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));mesh.position.set(x,y,z);mesh.userData.label=label;parent.add(mesh);return mesh;}
const floor=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshStandardMaterial({color:0xe0e5d8,roughness:1}));floor.rotation.x=-Math.PI/2;floor.position.y=-.07;floor.receiveShadow=true;scene.add(floor);
const platform=cyl(2.27,.035,stone,0,-.04,0);platform.scale.z=.63;
box(3.04,.12,.82,dark,0,.08,0);box(3.08,.023,.85,glow,0,.145,0);box(3.2,.055,1.05,stone,0,1.0225,0);box(3.12,.018,1,glow,0,.985,0);
const bays=[];for(let i=0;i<5;i++){const g=new THREE.Group();g.position.x=(i-2)*.62;g.userData.home=g.position.x;model.add(g);bays.push(g);box(.602,.43,.9,dark,0,.37,0,g);box(.585,.018,.93,metal,0,.588,0,g);/* Front bay fascia created directly as working acrylic document drawer below (avoids leaking 10 unused textures). */box(.55,.34,.87,glass,0,.79,0,g);box(.009,.37,.91,metal,-.297,.785,0,g);box(.009,.37,.91,metal,.297,.785,0,g);box(.48,.008,.6,glow,0,.965,0,g);
if(i===0){box(.13,.25,.035,stone,-.13,.735,0,g);text('A',.09,.09,-.13,.77,.02,'#17212f',g);box(.17,.015,.24,accent,.11,.64,.08,g);box(.17,.009,.24,stone,.11,.66,.08,g);}if(i===1){cyl(.085,.23,metal,-.11,.72,0,g);box(.2,.18,.06,stone,.13,.71,.06,g);text('AV',.16,.06,.13,.74,.095,'#17212f',g);}if(i===2){box(.3,.23,.03,metal,0,.75,0,g);box(.265,.195,.01,accent,0,.75,.021,g);const tor=new THREE.Mesh(new THREE.TorusGeometry(.06,.013,12,40),glow);tor.position.set(0,.76,.04);g.add(tor);}if(i===3){box(.31,.025,.28,stone,0,.64,0,g);box(.03,.2,.03,metal,-.13,.75,-.1,g);box(.03,.2,.03,metal,.13,.75,-.1,g);box(.31,.035,.2,accent,0,.86,-.05,g);}if(i===4){for(let j=0;j<4;j++)box(.23,.025,.18,j%2?metal:stone,0,.64+j*.038,0,g);}}
const halo=new THREE.Group();model.add(halo);ring(1.76,.57,2.22,.095,metal,halo);ring(1.66,.47,2.21,.015,glow,halo);ring(1.76,.57,2.318,.095,metal,halo);for(const x of [-1.5,1.5])box(.045,1.28,.05,metal,x,1.63,-.32);text('ArtViSiON',1.1,.24,0,2.26,.575,'#17212f',halo);text('PRODUCTION DESIGN',.6,.07,0,2.075,.52,'#17212f',halo);
const screenGroup=new THREE.Group();screenGroup.position.set(.08,1.245,.16);screenGroup.rotation.x=-.55;model.add(screenGroup);
let angle=.44,elev=.24,radius=(innerWidth<700?15.6:12.8),auto=true,ambientAutoOrbit=true,lastManualAt=0,exploded=false,drag=false,lastX=0,lastY=0,view='perspective';
function resize(){const w=host.clientWidth||window.innerWidth,h=host.clientHeight||window.innerHeight;if(!w||!h)return;renderer.setSize(w,h,false);renderer.domElement.style.width='100%';renderer.domElement.style.height='100%';camera.aspect=w/h;camera.updateProjectionMatrix();}window.addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize);if(typeof ResizeObserver!=='undefined')new ResizeObserver(resize).observe(host);resize();
const orbit=$('#rotate');orbit.onclick=()=>{auto=!auto;orbit.classList.toggle('selected',auto);};$('#explode').onclick=()=>setExploded(!exploded);$('#dimension').onclick=()=>toggleDimensions();
$$('[data-view]').forEach(b=>b.onclick=()=>{resetFocus();view=b.dataset.view;auto=false;orbit.classList.remove('selected');$$('[data-view]').forEach(e=>e.classList.toggle('selected',e===b));if(view==='front'){angle=0;elev=.12;radius=10.8;}else if(view==='top'){angle=0;elev=1.45;radius=11;}else{angle=.3;elev=.43;radius=10.8;}});
renderer.domElement.onpointerdown=e=>{if(window.__owlGrabActive)return;if(e.pointerType==='mouse'&&e.button!==0)return;focusTween=null;drag=true;lastX=e.clientX;lastY=e.clientY;auto=false;lastManualAt=performance.now();orbit.classList.remove('selected');try{renderer.domElement.setPointerCapture(e.pointerId);}catch{}};renderer.domElement.onpointermove=e=>{if(!drag)return;angle-=(e.clientX-lastX)*.007;elev=Math.max(-.04,Math.min(1.45,elev+(e.clientY-lastY)*.005));lastX=e.clientX;lastY=e.clientY;lastManualAt=performance.now();};renderer.domElement.onpointerup=e=>{drag=false;lastManualAt=performance.now();try{if(renderer.domElement.hasPointerCapture?.(e.pointerId))renderer.domElement.releasePointerCapture(e.pointerId);}catch{}};renderer.domElement.onpointercancel=()=>{drag=false;};renderer.domElement.addEventListener('wheel',e=>{e.preventDefault();focusTween=null;lastManualAt=performance.now();const unit=e.deltaMode===1?16:e.deltaMode===2?240:1;const dy=Math.max(-140,Math.min(140,e.deltaY*unit));const gain=e.ctrlKey?0.016:0.0055;const rMin=window.__mascotFocusMode?1.65:2.1;const rMax=window.__mascotFocusMode?6.8:22.0;radius=Math.max(rMin,Math.min(rMax,radius+dy*gain));},{passive:false});
$('#fullscreen').onclick=()=>{const el=$('.workspace');if(document.fullscreenElement)document.exitFullscreen();else el.requestFullscreen?.();};document.addEventListener('fullscreenchange',()=>setTimeout(resize,80));
const finishes=[['Champagne','& obsidian',0xb7a07a,0x282e28,0xd6d5c3],['Porcelain','& bronze',0xac8863,0xd6d5c8,0xe8e4d7],['Sage','& graphite',0x8d9d86,0x303b36,0xc1c9b6]];$$('.swatch').forEach(b=>b.onclick=()=>{const f=finishes[+b.dataset.finish];metal.color.setHex(f[2]);dark.color.setHex(f[3]);stone.color.setHex(f[4]);$('#finishName').innerHTML=f[0]+'<br><small>'+f[1]+'</small>';$('.material-name').textContent=`0${+b.dataset.finish+1} / ${f[0].toUpperCase()} ${f[1].toUpperCase()}`;$$('.swatch').forEach(e=>e.classList.toggle('selected',e===b));});
const cameraTarget=new THREE.Vector3(0,1.05,1.15);let focusTween=null;
let prev=0;function frame(t){requestAnimationFrame(frame);if(document.hidden||appPaused){prev=t;return;}if(t-frameStamp<1000/targetFPS-1)return;frameStamp=t;const dt=Math.min((t-prev)/1000,.05);prev=t;if(!auto&&ambientAutoOrbit&&!window.__mascotFocusMode&&!drag&&!focusTween&&lastManualAt&&(t-lastManualAt)>8500){auto=true;orbit.classList.add('selected');const ob=$('#av-orbit-btn');if(ob){ob.classList.add('active','live-orbit');}}if(auto&&!drag&&(!focusTween||focusTween.keepOrbit))angle+=dt*.088;if(focusTween){const k=1-Math.exp(-dt*(focusTween.speed||4.8));cameraTarget.lerp(focusTween.center,k);radius+=(focusTween.radius-radius)*k;elev+=(focusTween.elev-elev)*k;if(typeof focusTween.angle==='number'&&!focusTween.keepOrbit){let da=((focusTween.angle-angle+Math.PI*3)%(Math.PI*2))-Math.PI;angle+=da*k;}if(cameraTarget.distanceTo(focusTween.center)<.004&&Math.abs(radius-focusTween.radius)<.006&&(focusTween.keepOrbit||typeof focusTween.angle!=='number'||Math.abs(((focusTween.angle-angle+Math.PI*3)%(Math.PI*2))-Math.PI)<.006))focusTween=null;}camera.position.set(cameraTarget.x+Math.sin(angle)*radius*Math.cos(elev),cameraTarget.y+Math.sin(elev)*radius,cameraTarget.z+Math.cos(angle)*radius*Math.cos(elev));camera.lookAt(cameraTarget);updateOutdoorLighting(dt);updateAssembly(dt);updateGlassDrawers(dt);updateExecutionEffects(dt,t/1000);updateMainDocumentDrawers(dt);updateProductLOD();updateDimensionLabels();rotatingA.rotation.y+=dt*(matchMedia('(prefers-reduced-motion: reduce)').matches?0:.7);if(window.__updateOwlCounter)window.__updateOwlCounter(dt,t);if(!isolationRoot||t-backgroundStamp>180||focusTween||drag){renderer.render(scene,camera);backgroundStamp=t;}renderCounterIsolation();}requestAnimationFrame(frame);

// Concept 03: an inhabited portfolio, made entirely from real 3D geometry.
const environment=new THREE.Group();scene.add(environment);
const cream=new THREE.MeshStandardMaterial({color:0xe8dfca,roughness:.7});
const terracotta=new THREE.MeshStandardMaterial({color:0xad7059,roughness:.6});
const forest=new THREE.MeshStandardMaterial({color:0x4d6a58,roughness:.6});
const navy=new THREE.MeshStandardMaterial({color:0x455b67,roughness:.6});
const colors=[terracotta,forest,metal,navy,accent];
const worlds=[];
function panel(w,h,x,y,z,mat,parent){return box(w,h,.035,mat,x,y,z,parent);}
function label(str,w,x,y,z,parent,col='#f5eedb'){return text(str,w,w*.15,x,y,z,col,parent);}
function pedestal(x,z,w,parent){cyl(w,.1,dark,x,.02,z,parent);cyl(w*.98,.015,glow,x,.08,z,parent);cyl(w*.96,.48,stone,x,.33,z,parent);cyl(w,.045,metal,x,.59,z,parent);}
// The five independent worlds form an open crescent around the hero counter.
const positions=[[-2.85,-.75],[-2,-2.1],[0,-2.65],[2,-2.1],[2.85,-.75]];
positions.forEach(([x,z],i)=>{const g=new THREE.Group();g.position.set(x,0,z);environment.add(g);worlds.push(g);pedestal(0,0,.68,g);const arch=new THREE.Group();g.add(arch);box(.035,1.25,.035,metal,-.59,1.2,-.38,arch);box(.035,1.25,.035,metal,.59,1.2,-.38,arch);box(1.2,.045,.04,metal,0,1.82,-.38,arch);box(1.08,.014,.03,glow,0,1.79,-.35,arch);panel(1.04,.25,0,1.61,-.4,colors[i],g);label(data[i].name.toUpperCase(),1.0,0,1.63,-.37,g);/* Clean circular pedestal fronts without repeated label text. */});
// A: advertising — illuminated billboard, print stack, banner and media screen.
{
 const g=worlds[0];box(.04,.48,.04,metal,-.22,.86,-.13,g);panel(.62,.34,-.22,1.06,-.12,dark,g);panel(.58,.30,-.22,1.06,-.095,terracotta,g);label('MAKE',.43,-.22,1.12,-.07,g);label('SOME NOISE.',.45,-.22,1.01,-.07,g);
 box(.22,.025,.14,dark,.33,.63,.12,g);box(.025,.4,.025,metal,.33,.84,.12,g);panel(.2,.34,.33,.86,.14,cream,g);label('A↗',.16,.33,.91,.162,g,'#17212f');
 for(let j=0;j<5;j++){const p=box(.26,.007,.2,j%2?terracotta:cream,-.18,.63+j*.013,.28,g);p.rotation.y=j*.12;}
 panel(.24,.16,.13,.71,.4,dark,g);label('PLAY ▶',.18,.13,.72,.425,g);
}
// B: branding — entrance architecture, pylon, lightbox and branded delivery van.
{
 const g=worlds[1];box(.07,.46,.12,forest,-.25,.85,-.18,g);box(.07,.46,.12,forest,.25,.85,-.18,g);box(.57,.12,.12,forest,0,1.08,-.18,g);label('YOUR BRAND',.47,0,1.08,-.11,g);
 box(.12,.58,.1,metal,-.43,.91,.11,g);panel(.1,.49,-.43,.94,.166,forest,g);label('AV',.09,-.43,1.07,.19,g);
 box(.35,.16,.15,cream,.11,.75,.22,g);box(.12,.13,.15,forest,.33,.735,.22,g);panel(.09,.06,.33,.76,.302,navy,g);label('ARTVISION',.26,.1,.76,.303,g,'#17212f');
 for(const x of [-.01,.3]){const wh=cyl(.045,.18,dark,x,.66,.22,g);wh.rotation.x=Math.PI/2;}
 const lightbox=cyl(.115,.04,glow,.4,1.16,-.02,g);lightbox.rotation.x=Math.PI/2;label('AV',.15,.4,1.16,.006,g,'#17212f');
}
// C: creative — a tiny open art gallery with layered canvas, sculptural award and festival motifs.
{
 const g=worlds[2];panel(.43,.51,-.22,.94,-.18,metal,g);panel(.38,.46,-.22,.94,-.154,cream,g);
 for(let j=0;j<3;j++){const s=new THREE.Mesh(new THREE.TorusGeometry(.095-j*.019,.009,8,40),j%2?terracotta:forest);s.position.set(-.22,.96,-.126+j*.004);g.add(s);}
 panel(.26,.32,.23,.84,-.12,forest,g);label('আলপনা',.22,.23,.89,-.095,g);label('CULTURE',.21,.23,.79,-.095,g);
 cyl(.085,.04,metal,.23,.65,.25,g);const award=new THREE.Mesh(new THREE.OctahedronGeometry(.1),metal);award.position.set(.23,.84,.25);award.scale.y=1.55;g.add(award);cyl(.014,.13,metal,.23,.74,.25,g);
 const mandala=new THREE.Mesh(new THREE.TorusGeometry(.14,.016,8,32),terracotta);mandala.rotation.x=-Math.PI/2;mandala.position.set(-.2,.65,.25);g.add(mandala);cyl(.055,.014,glow,-.2,.65,.25,g);
}
// D: spatial design — a miniature exhibition pavilion, retail display and gift set.
{
 const g=worlds[3];box(.58,.025,.4,cream,-.08,.64,0,g);for(const x of [-.33,.17])box(.025,.44,.025,metal,x,.86,-.13,g);box(.58,.06,.25,navy,-.08,1.1,-.04,g);label('EXPERIENCE',.48,-.08,1.1,.092,g);panel(.45,.32,-.08,.87,-.18,accent,g);label('SPACE / 01',.34,-.08,.92,-.157,g);box(.26,.13,.11,stone,-.08,.72,.11,g);
 box(.17,.3,.18,navy,.36,.78,.12,g);box(.2,.02,.21,metal,.36,.94,.12,g);box(.09,.11,.08,cream,.36,1.005,.12,g);box(.1,.09,.1,terracotta,-.26,.7,.32,g);box(.013,.095,.105,metal,-.26,.7,.32,g);box(.16,.16,.025,metal,.07,.72,.35,g);
}
// E: execution — CNC bed, laser frame, packaging, finish swatches and camera rig.
{
 const g=worlds[4];box(.52,.08,.38,dark,-.09,.68,-.04,g);box(.44,.016,.3,metal,-.09,.73,-.04,g);for(const x of [-.31,.13])box(.025,.27,.035,metal,x,.87,-.16,g);box(.47,.035,.04,metal,-.09,1,-.16,g);box(.065,.14,.06,terracotta,-.09,.92,-.16,g);
 for(let j=0;j<4;j++)box(.18,.012,.13,[cream,forest,metal,terracotta][j],-.24,.75+j*.023,.2,g);
 box(.17,.18,.14,cream,.32,.72,.16,g);box(.012,.185,.145,metal,.32,.72,.16,g);label('AV',.12,.32,.75,.235,g,'#17212f');
 const cameraBody=box(.14,.09,.08,dark,.32,1.01,-.17,g);const lens=cyl(.038,.08,metal,.32,1.01,-.10,g);lens.rotation.x=Math.PI/2;
 for(let j=0;j<3;j++){const leg=box(.012,.36,.012,dark,.32+Math.sin(j*2.1)*.06,.8,-.17+Math.cos(j*2.1)*.06,g);leg.rotation.z=Math.sin(j*2.1)*.3;}
}
// Floating material library and floor circuit connect the entire installation.
const groundRing=ring(3.75,2.95,-.025,.018,metal,environment);groundRing.position.z=-.65;
const groundRing2=ring(3.81,3.01,-.024,.006,glow,environment);groundRing2.position.z=-.65;
for(let i=0;i<18;i++){const angle=i/18*Math.PI*2;const m=box(.13,.009,.055,metal,Math.cos(angle)*3.74,-.018,Math.sin(angle)*2.95-.65,environment);m.rotation.y=-angle;}
const floorTitle=text('THE LIVING PORTFOLIO',2.15,.25,0,.005,-3.65,'#17212f',environment);floorTitle.rotation.x=-Math.PI/2;
const suspended=ring(2.8,1.1,2.95,.016,metal,environment);suspended.position.z=-1.35;
const suspendedGlow=ring(2.78,1.08,2.94,.008,glow,environment);suspendedGlow.position.z=-1.35;
for(const x of [-2.4,2.4]){box(.018,.88,.018,metal,x,3.4,-1.9166,environment);}
// Status and focus are connected to physical worlds, not just interface cards.
const oldSelect=select;
$$('.division').forEach(b=>b.onclick=()=>{select(+b.dataset.id);focusItem(environment.visible?worlds[selected]:bays[selected],selected);worlds.forEach((w,i)=>w.scale.setScalar(i===selected?1.075:1));});
$('#showroom').onclick=()=>{environment.visible=true;resetFocus();$('#showroom').classList.add('selected');$('#counterOnly').classList.remove('selected');};
$('#counterOnly').onclick=()=>{environment.visible=false;resetFocus();$('#counterOnly').classList.add('selected');$('#showroom').classList.remove('selected');};
$('#cinema').onclick=()=>{document.body.classList.toggle('cinema');$('#cinema').classList.toggle('selected');};
const picker=new THREE.Raycaster();let pressPoint=null;
renderer.domElement.addEventListener('pointerdown',e=>{pressPoint=[e.clientX,e.clientY];});
renderer.domElement.addEventListener('pointerup',e=>{if(window.__mascotFocusMode)return;if(!pressPoint||Math.hypot(e.clientX-pressPoint[0],e.clientY-pressPoint[1])>6)return;const rect=renderer.domElement.getBoundingClientRect();picker.setFromCamera(new THREE.Vector2((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1),camera);const hits=picker.intersectObjects([...worlds,...bays],true);if(!hits.length)return;let item=hits[0].object;while(item.parent&&!worlds.includes(item)&&!bays.includes(item))item=item.parent;const i=worlds.includes(item)?worlds.indexOf(item):bays.indexOf(item);if(i>=0){select(i);focusItem(worlds.includes(item)?worlds[i]:model,i,data[i].name+' / complete counter');}});

// Original ArtViSiON identity: silver, white, graphite and signature red.
metal.color.set('#acb3bd');metal.metalness=.78;metal.roughness=.3;
dark.color.set('#20252d');stone.color.set('#f4f5f7');accent.color.set('#e3131b');
cream.color.set('#f5f6f8');terracotta.color.set('#e3131b');forest.color.set('#677487');navy.color.set('#293440');
glow.color.set('#fff7ef');glow.emissive.set('#ffede2');glow.emissiveIntensity=.7;
floor.material.color.set('#e4e8ed');scene.fog.color.set('#eceff2');
finishes[0]=['Signature red','& silver',0xd0d6de,0x1f242d,0xe8e5de];
finishes[1]=['Arctic white','& graphite',0xc3c9d1,0x424b58,0xffffff];
finishes[2]=['Graphite','& red',0x8c949f,0x181d25,0xd7dde5];
$('#finishName').innerHTML='Signature red<br><small>& silver</small>';
$('.material-name').textContent='01 / SIGNATURE RED & SILVER';
$$('.swatch').forEach((b,i)=>{b.style.setProperty('--sw',['#e3131b','#f5f6f8','#29313c'][i]);b.title=['Signature red & silver','Arctic white & graphite','Graphite & red'][i];});
const resetButton=document.createElement('button');resetButton.id='resetView';resetButton.textContent='↶ Reset view';$('.view-controls').appendChild(resetButton);
const focusStatus=document.createElement('div');focusStatus.className='focus-status';focusStatus.innerHTML='<span>CLICK A MODEL TO ZOOM IN</span>';$('.workspace').appendChild(focusStatus);
function resetFocus(){clearCounterIsolation();const narrow=innerWidth<700;focusTween={center:new THREE.Vector3(0,1.05,environment.visible?1.15:2.15),radius:environment.visible?(narrow?15.6:12.8):(narrow?13.2:10.4),elev:environment.visible?.24:.20};auto=false;orbit.classList.remove('selected');$('.focus-status').innerHTML='<span>CLICK A MODEL TO ZOOM IN</span>';}
resetButton.onclick=()=>{resetFocus();angle=.3;};
function focusItem(object,i,labelText){setCounterIsolation(object);scene.updateMatrixWorld(true);const bounds=new THREE.Box3().setFromObject(object);const center=bounds.getCenter(new THREE.Vector3());const size=bounds.getSize(new THREE.Vector3());const extent=Math.max(size.x,size.y,size.z);const fullCounter=worlds.includes(object)||object===model||bays.includes(object);const verticalFov=THREE.MathUtils.degToRad(camera.fov);const safeAspect=Math.max(.26,camera.aspect*(innerWidth>700?.62:.88));const fitVertical=size.y/(2*Math.tan(verticalFov/2));const fitHorizontal=Math.max(size.x,size.z)/(2*Math.tan(verticalFov/2)*safeAspect);const fittedDistance=Math.max(fitVertical,fitHorizontal)*1.3+size.z*.6;focusTween={center,radius:fullCounter?Math.max(3.9,fittedDistance):Math.max(1.15,extent*2.5),elev:fullCounter?.16:.22};auto=false;orbit.classList.remove('selected');angle=.18;$('.focus-status').innerHTML='';const text=document.createElement('span');text.textContent=(labelText||data[i].name+' / miniature detail').toUpperCase();$('.focus-status').appendChild(text);const back=document.createElement('button');back.textContent='↶ Show full environment';back.onclick=()=>{resetFocus();angle=.3;};$('.focus-status').appendChild(back);}
// All service and product catalogue entries are actionable focus targets.
$('#cards').addEventListener('click',e=>{const card=e.target.closest('.service-card');if(!card)return;const prefix=card.querySelector('.eyebrow').textContent.trim()[0];const i='ABCDE'.indexOf(prefix);if(i<0)return;const product=e.target.closest('.product-tags span');const title=product?product.textContent:card.querySelector('h3').textContent;select(i);tab('studio');environment.visible=true;const g=worlds[i];const candidates=g.children.filter(c=>c.position.y>.6&&c.position.y<1.3&&c.isMesh&&!c.material?.transparent);const idx=product?data[i].products.indexOf(title):data[i].services.indexOf(title);focusItem(product&&candidates.length?candidates[Math.max(idx,0)%candidates.length]:g,i,title);});
$('#cards').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.service-card,.product-tags span')){e.preventDefault();e.target.click();}});
function enableCards(){ $$('.service-card').forEach(c=>{c.tabIndex=0;c.setAttribute('role','button');c.setAttribute('aria-label','Zoom to '+c.querySelector('h3').textContent);});$$('.product-tags span').forEach(c=>{c.tabIndex=0;c.setAttribute('role','button');c.setAttribute('aria-label','Zoom to '+c.textContent);});}
new MutationObserver(enableCards).observe($('#cards'),{childList:true});enableCards();
window.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.key.toLowerCase()==='r'){if(window.__avResetShowcase)window.__avResetShowcase();else resetFocus();return;}if(window.__mascotFocusMode)return;if(+e.key>=1&&+e.key<=5)focusItem(environment.visible?worlds[+e.key-1]:bays[+e.key-1],+e.key-1);});

// Dimensioned assembly: metres in scene; millimetres in the schedule.
let dimensionsOn=false;
const dimensionGroup=new THREE.Group();scene.add(dimensionGroup);dimensionGroup.visible=false;
const dimensionLabels=[];
const measureMaterial=new THREE.LineBasicMaterial({color:0xb50916,depthTest:false});
function dimension(a,b,label,anchor){const points=[new THREE.Vector3(...a),new THREE.Vector3(...b)];const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),measureMaterial);line.renderOrder=20;dimensionGroup.add(line);const direction=new THREE.Vector3().subVectors(points[1],points[0]).normalize();const tick=Math.abs(direction.y)>.7?new THREE.Vector3(.065,0,0):new THREE.Vector3(0,.065,0);for(const p of points){const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints([p.clone().sub(tick),p.clone().add(tick)]),measureMaterial);l.renderOrder=20;dimensionGroup.add(l);}const el=document.createElement('div');el.className='dimension-label hidden';el.textContent=label;$('.workspace').appendChild(el);dimensionLabels.push({el,point:new THREE.Vector3(...anchor)});}
dimension([-1.6,.12,.92],[1.6,.12,.92],'MAIN COUNTER · W 3200', [0,.12,.92]);
dimension([-1.91,0,.525],[-1.91,1.05,.525],'TOP H 1050',[-1.91,.6,.525]);
dimension([1.87,.12,-.525],[1.87,.12,.525],'D 1050',[1.87,.12,0]);
dimension([-1.772,2.52,0],[1.772,2.52,0],'HALO ENVELOPE · W 3544', [0,2.52,0]);
dimension([2.08,0,-.58],[2.08,2.4,-.58],'OVERALL H 2400',[2.08,1.9,-.58]);
positions.forEach(([x,z],i)=>{dimension([x-.68,.12,z+.76],[x+.68,.12,z+.76],`${'ABCDE'[i]} · Ø 1360 / TOP H 613`,[x,.12,z+.76]);dimension([x+.8,0,z],[x+.8,1.8425,z],`FRAME H 1843`,[x+.8,1.45,z]);});
const schedule=document.createElement('section');schedule.className='dimension-schedule hidden';schedule.innerHTML='<button class="dimension-close" aria-label="Close dimensions">✕</button><h3>DIMENSION SCHEDULE <small>mm</small></h3><p>Nominal assembled model · 1 scene unit = 1000 mm</p><table><thead><tr><th>Assembly</th><th>W / Ø</th><th>D</th><th>H</th></tr></thead><tbody><tr><td>Main worktop</td><td>3200</td><td>1050</td><td>1050</td></tr><tr><td>Halo envelope¹</td><td>3544</td><td>1164</td><td>2400</td></tr><tr><td>Body plinth²</td><td>3040</td><td>820</td><td>120</td></tr><tr><td>Each bay module²</td><td>602</td><td>900</td><td>430²</td></tr><tr><td>A · Advertising island</td><td>Ø1360</td><td>—</td><td>613 / 1843³</td></tr><tr><td>B · Branding island</td><td>Ø1360</td><td>—</td><td>613 / 1843³</td></tr><tr><td>C · Creative island</td><td>Ø1360</td><td>—</td><td>613 / 1843³</td></tr><tr><td>D · Designing island</td><td>Ø1360</td><td>—</td><td>613 / 1843³</td></tr><tr><td>E · Execution island</td><td>Ø1360</td><td>—</td><td>613 / 1843³</td></tr></tbody></table><p>¹ Includes halo bevels; excludes stage and suspended installation. ² Component height, not floor-to-top. ³ Pedestal top / display frame top. Values rounded to nearest mm.</p><p class="warning">Model dimensions—not site-verified fabrication drawings. Exploded offsets and selection scaling are excluded. Confirm tolerances, supports, access and electrical details before manufacture.</p>';
$('.workspace').appendChild(schedule);schedule.querySelector('button').onclick=()=>toggleDimensions(false);
function toggleDimensions(force){dimensionsOn=typeof force==='boolean'?force:!dimensionsOn;if(dimensionsOn){exploded=false;$('#explode').classList.remove('selected');worlds.forEach(g=>g.scale.setScalar(1));bays.forEach(g=>g.position.z=0);resetFocus();}dimensionGroup.visible=dimensionsOn;$('#dimension').classList.toggle('selected',dimensionsOn);$('.dimensions').classList.toggle('hidden',!dimensionsOn);schedule.classList.toggle('hidden',!dimensionsOn);if(!dimensionsOn)dimensionLabels.forEach(item=>item.el.classList.add('hidden'));updateDimensionLabels();}
function updateDimensionLabels(){if(typeof dimensionsOn==='undefined'||!dimensionsOn)return;camera.updateMatrixWorld();for(const item of dimensionLabels){const p=item.point.clone().project(camera);const visible=dimensionsOn&&p.z>-1&&p.z<1&&Math.abs(p.x)<.98&&Math.abs(p.y)<.97;item.el.classList.toggle('hidden',!visible);if(visible){item.el.style.left=((p.x+1)/2*host.clientWidth)+'px';item.el.style.top=((-p.y+1)/2*host.clientHeight)+'px';}}}
const originalSelectDimension=select;
// Exit measurement mode before changing the display pose.
$$('.division').forEach(b=>b.addEventListener('click',()=>{if(dimensionsOn)toggleDimensions(false);}));
$('#explode').addEventListener('click',()=>{if(dimensionsOn)toggleDimensions(false);});
const dimensionCard=document.createElement('article');dimensionCard.className='model-dimensions-info';dimensionCard.innerHTML='<h3>All five display islands</h3><p>Each: Ø1360 mm base footprint · 613 mm pedestal top · 1843 mm display-frame height. Main countertop: 3200 × 1050 mm at 1050 mm height. Main halo envelope: 3544 × 1164 mm at 2400 mm overall height. Sizes are nominal assembled-model measurements, rounded to the nearest mm; they are not site-verified production dimensions.</p>';
($('#av-counter-dim-slot')||$('#build')).appendChild(dimensionCard);

const originalWhatsAppQR=["1111111011011000100001000110101111111","1000001010001001101110100110101000001","1011101011110010100101011110001011101","1011101001101111011011100111001011101","1011101010110110111101101000001011101","1000001001000011001001110010001000001","1111111010101010101010101010101111111","0000000001101001101110100100000000000","1001111111011110110010100000110010111","0101100000111100101100110101000110110","1001011111110011010011010011001111001","1011100100110010110000010010000001111","1101011100111111101110110011001001101","0101100100011100110100111101000011010","0010001110011001110111000001010011101","0101000111011001100000001011000101100","0000011111110111000100010110101000111","1100110010100110111101000011000100000","0100001000010111101110010111111000101","1110100010000011101010111110011010001","1011101001100100011110000001101111000","0001000100111011110110011001100010110","1100111010000111101010011011101101011","1000100000110010011010111000011111101","0011101010010111100100111001011000001","1000100011101001001010110111000011000","1101011100011001101111000101110100111","1010110110101110001000111011100010110","1000101011101011010000110111111110111","0000000010000011110110101010100010110","1111111011010001110111111100101010011","1000001011110111000110001111100010010","1011101011001110010000000011111110001","1011101011001101001110110111111000111","1011101001011101101001110010110011101","1000001001111101111000011011001010111","1111111010001011110100000011101100001"];
const originalWhatsAppURL="https://wa.me/919009001551?text=Hi%20RJ%2C%20I%20want%20to%20discuss%20a%20project.";

// Restored original countertop accessories. All sit on the front main counter.
const accessories=new THREE.Group();model.add(accessories);
const aStand=new THREE.Group();aStand.position.set(1.12,1.05,.12);accessories.add(aStand);
box(.2,.045,.2,dark,0,.0225,0,aStand);box(.2,.006,.2,metal,0,.048,0,aStand);
const turntableGlow=new THREE.Mesh(new THREE.TorusGeometry(.088,.0035,10,64),new THREE.MeshStandardMaterial({color:0xff1427,emissive:0xe3131b,emissiveIntensity:2}));turntableGlow.rotation.x=-Math.PI/2;turntableGlow.position.y=.053;aStand.add(turntableGlow);
const rotatingA=new THREE.Group();rotatingA.position.y=.052;aStand.add(rotatingA);
const aShape=new THREE.Shape();aShape.moveTo(-.065,0);aShape.lineTo(-.014,.14);aShape.lineTo(.014,.14);aShape.lineTo(.065,0);aShape.lineTo(.036,0);aShape.lineTo(.023,.038);aShape.lineTo(-.023,.038);aShape.lineTo(-.036,0);aShape.closePath();
const aHole=new THREE.Path();aHole.moveTo(-.016,.063);aHole.lineTo(.016,.063);aHole.lineTo(0,.109);aHole.closePath();aShape.holes.push(aHole);
const aGeometry=new THREE.ExtrudeGeometry(aShape,{depth:.025,bevelEnabled:true,bevelSize:.001,bevelThickness:.001,bevelSegments:2});
const acrylicA=new THREE.Mesh(aGeometry,new THREE.MeshPhysicalMaterial({color:0xf5f7fb,metalness:.25,roughness:.2,clearcoat:1}));acrylicA.position.z=-.0125;rotatingA.add(acrylicA);
const aEdge=new THREE.LineSegments(new THREE.EdgesGeometry(aGeometry),new THREE.LineBasicMaterial({color:0xff001c}));aEdge.position.copy(acrylicA.position);rotatingA.add(aEdge);
label('EST. 2014',.21,0,-.025,.118,aStand,'#17212f');
const qrStand=new THREE.Group();qrStand.position.set(-1.15,1.05,.16);accessories.add(qrStand);box(.12,.008,.07,dark,0,.004,0,qrStand);
const qrBoard=box(.11,.155,.004,stone,0,.085,-.004,qrStand);qrBoard.rotation.x=-.2;
const qrCanvas=document.createElement('canvas');qrCanvas.width=qrCanvas.height=540;const qc=qrCanvas.getContext('2d');qc.fillStyle='#ffffff';qc.fillRect(0,0,540,540);qc.fillStyle='#000000';const cell=12;originalWhatsAppQR.forEach((row,y)=>[...row].forEach((v,x)=>{if(v==='1')qc.fillRect((x+4)*cell,(y+4)*cell,cell,cell);}));
const qrTexture=new THREE.CanvasTexture(qrCanvas);qrTexture.magFilter=THREE.NearestFilter;qrTexture.minFilter=THREE.LinearFilter;
const qrPlane=new THREE.Mesh(new THREE.PlaneGeometry(.102,.102),new THREE.MeshBasicMaterial({map:qrTexture}));qrPlane.position.set(0,.095,.001);qrPlane.rotation.x=-.2;qrStand.add(qrPlane);label('WHATSAPP',.093,0,.032,.011,qrStand,'#17212f');
const cardHolder=new THREE.Group();cardHolder.position.set(-.83,1.05,.28);accessories.add(cardHolder);box(.1,.03,.05,dark,0,.015,0,cardHolder);box(.1,.004,.052,metal,0,.031,0,cardHolder);
for(let j=0;j<5;j++){const c=box(.085,.024,.002,cream,0,.046,.006*j,cardHolder);c.rotation.x=-.12;}label('ARTVISION',.073,0,.047,.028,cardHolder,'#b00814');
const brochure=new THREE.Group();brochure.position.set(-.59,1.05,.19);accessories.add(brochure);box(.13,.012,.1,metal,0,.006,0,brochure);const sheet=box(.105,.16,.005,cream,0,.09,-.013,brochure);sheet.rotation.x=-.16;label('YOUR VISION',.09,0,.125,.005,brochure,'#b00814');label('OUR CREATION',.09,0,.095,.011,brochure,'#17212f');
const penCup=cyl(.025,.055,dark,.76,1.0775,.26,accessories);for(let i=0;i<3;i++){const pen=cyl(.0025,.095,i===0?accent:metal,.746+i*.013,1.12,.26,accessories);pen.rotation.z=(i-1)*.12;}
// Accessible close-up buttons supplement the original scan-ready QR.
const accessoryControls=document.createElement('div');accessoryControls.className='accessory-controls';accessoryControls.innerHTML='<b>MAIN COUNTER DETAILS</b><button data-accessory="a">↻ Rotating A</button><button data-accessory="qr">▦ WhatsApp QR</button><button data-accessory="cards">▤ Cards & brochures</button>';
$('.workspace').appendChild(accessoryControls);
accessoryControls.querySelectorAll('button').forEach(b=>b.onclick=()=>{const key=b.dataset.accessory;focusItem(key==='a'?aStand:key==='qr'?qrStand:brochure,0,key==='a'?'Original rotating acrylic A':key==='qr'?'WhatsApp QR / original contact':'Card holder & brochure stand');});
// Restore turning animation independently of camera orbit.
// Rotating logo is animated in the single shared render loop.

// Counter-mounted tablet: landscape touch catalogue, not a static label.
/* Interactive 2K countertop touchscreen mounted directly on screenGroup. */
const tabletShell=box(.66,.44,.035,dark,0,0,0,screenGroup);
const tabletCanvas=document.createElement('canvas');tabletCanvas.width=1980;tabletCanvas.height=1320;const tc=tabletCanvas.getContext('2d');tc.setTransform(1.5,0,0,1.5,0,0);
tc.fillStyle='#f5f7fb';tc.fillRect(0,0,1320,880);tc.fillStyle='#161e2b';tc.fillRect(0,0,1320,145);tc.fillStyle='#ffffff';tc.font='bold 57px Arial';tc.fillText('ArtViSiON',60,90);tc.fillStyle='#ff4250';tc.font='bold 24px Arial';tc.fillText('TOUCH TO EXPLORE',855,85);tc.fillStyle='#17212f';tc.font='bold 50px Arial';tc.fillText('Your vision. Our creation.',60,237);tc.fillStyle='#44546a';tc.font='29px Arial';tc.fillText('5 divisions • 28 services • 21 sample products',60,290);
data.forEach((d,i)=>{const y=335+i*94;tc.fillStyle=i===0?'#b50816':'#ffffff';tc.fillRect(55,y,1210,78);tc.fillStyle=i===0?'#fff':'#17212f';tc.font='bold 33px Arial';tc.fillText('ABCDE'[i]+'   '+d.name.toUpperCase(),85,y+49);tc.font='25px Arial';tc.fillText(d.services.length+' services  →',1000,y+48);});
const tabletTexture=new THREE.CanvasTexture(tabletCanvas);tabletTexture.colorSpace=THREE.SRGBColorSpace;tabletTexture.anisotropy=_maxAniso;tabletTexture.minFilter=THREE.LinearMipmapLinearFilter;tabletTexture.magFilter=THREE.LinearFilter;
const tabletFace=new THREE.Mesh(new THREE.PlaneGeometry(.616,.398),new THREE.MeshBasicMaterial({map:tabletTexture,toneMapped:false}));tabletFace.position.z=.019;screenGroup.add(tabletFace);
const tabletCamera=cyl(.004,.002,metal,0,.21,.019,screenGroup);tabletCamera.rotation.x=Math.PI/2;
box(.28,.025,.24,metal,.08,1.07,.1);box(.055,.13,.055,dark,.08,1.125,.07);
const tabletDialog=document.createElement('dialog');tabletDialog.id='tabletDialog';tabletDialog.innerHTML='<div class="tablet-bezel"><div class="tablet-top"><div><b>ArtViSi<span>ON</span></b><small>INTERACTIVE SERVICE & PRODUCT CATALOGUE</small></div><button id="closeTablet" aria-label="Close tablet">✕</button></div><div class="tablet-content"><div class="tablet-welcome"><span>YOUR VISION, OUR CREATION.</span><h2>What would you like to create?</h2><p>Choose a division, browse the catalogue and explore its miniature display.</p></div><div class="tablet-search"><input id="tabletSearch" placeholder="Search services or products…" aria-label="Search tablet catalogue"></div><div id="tabletTabs"></div><div class="tablet-results" id="tabletResults"></div></div><div class="tablet-footer"><span>28 SERVICES · 21 SAMPLE PRODUCTS</span><span>SELECT AN ITEM TO EXPLORE IN 3D ↗</span></div></div>';
document.body.appendChild(tabletDialog);
let tabletDivision=0;
function renderTablet(){const d=data[tabletDivision],q=$('#tabletSearch').value.toLowerCase();$('#tabletTabs').innerHTML=data.map((v,i)=>`<button data-tablet-tab="${i}" class="${i===tabletDivision?'selected':''}">${'ABCDE'[i]} / ${v.name}</button>`).join('');$('#tabletResults').innerHTML='<h3>SERVICES <span>'+d.services.length+'</span></h3><div class="tablet-items">'+d.services.map((s,i)=>({s,i})).filter(o=>o.s.toLowerCase().includes(q)).map(o=>`<button data-tablet-item="service" data-item-index="${o.i}"><small>SERVICE ${String(o.i+1).padStart(2,'0')}</small><strong>${o.s}</strong><p class="tablet-service-detail">${(d.serviceDetails?.[o.i]?.items||[]).join(' · ')}</p><span>Explore display ↗</span></button>`).join('')+'</div><h3>DISPLAY PRODUCTS <span>'+d.products.length+'</span></h3><div class="tablet-items">'+d.products.map((s,i)=>({s,i})).filter(o=>o.s.toLowerCase().includes(q)).map(o=>`<button data-tablet-item="product" data-item-index="${o.i}"><small>SAMPLE PRODUCT</small><strong>${o.s}</strong><p class="tablet-service-detail">${(originalCatalogue.products.find(p=>p.name===o.s)?.specs||[]).map(v=>v.join(': ')).join(' · ')}</p><span>View in 3D ↗</span></button>`).join('')+'</div><p class="tablet-note">All 21 original products are represented by concept miniatures. Open a glass drawer to explore.</p>';}
function openTablet(){tabletDivision=selected;$('#tabletSearch').value='';renderTablet();tabletDialog.showModal();}
$('#closeTablet').onclick=()=>tabletDialog.close();$('#tabletSearch').oninput=renderTablet;
$('#tabletTabs').onclick=e=>{const b=e.target.closest('[data-tablet-tab]');if(b){tabletDivision=+b.dataset.tabletTab;renderTablet();}};
$('#tabletResults').onclick=e=>{const b=e.target.closest('[data-tablet-item]');if(!b)return;const d=data[tabletDivision],name=(b.dataset.tabletItem==='service'?d.services:d.products)[+b.dataset.itemIndex];tabletDialog.close();select(tabletDivision);tab('studio');environment.visible=true;focusItem(worlds[tabletDivision],tabletDivision,name);};
const tabletButton=document.createElement('button');tabletButton.textContent='▣ Open touchscreen tablet';tabletButton.onclick=openTablet;$('.accessory-controls').appendChild(tabletButton);
let tabletPress=null;renderer.domElement.addEventListener('pointerdown',e=>tabletPress=[e.clientX,e.clientY]);renderer.domElement.addEventListener('pointerup',e=>{if(window.__mascotFocusMode)return;if(!tabletPress||Math.hypot(e.clientX-tabletPress[0],e.clientY-tabletPress[1])>6)return;const rect=renderer.domElement.getBoundingClientRect();picker.setFromCamera(new THREE.Vector2((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1),camera);if(picker.intersectObjects([tabletFace,tabletShell]).length)openTablet();});

// Responsive UX layer: compact tools, touch gestures, clear navigation and status.
const mobileTools=document.createElement('button');mobileTools.id='toggleTools';mobileTools.textContent='☷ Tools';mobileTools.setAttribute('aria-expanded','false');mobileTools.onclick=()=>{const open=document.body.classList.toggle('tools-open');mobileTools.setAttribute('aria-expanded',String(open));mobileTools.textContent=open?'✕ Close tools':'☷ Tools';};$('.workspace').appendChild(mobileTools);
const mobileHome=document.createElement('button');mobileHome.id='mobileReset';mobileHome.textContent='↶ Reset';mobileHome.onclick=()=>{resetFocus();angle=.3;};$('.workspace').appendChild(mobileHome);
const toast=document.createElement('div');toast.className='ux-toast';toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');document.body.appendChild(toast);let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('visible'),2600);}
const touchPointers=new Map();let previousPinch=0;
renderer.domElement.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;touchPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(touchPointers.size===2){drag=false;focusTween=null;auto=false;orbit.classList.remove('selected');const p=[...touchPointers.values()];previousPinch=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);e.stopImmediatePropagation();}},true);
renderer.domElement.addEventListener('pointermove',e=>{if(!touchPointers.has(e.pointerId))return;touchPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(touchPointers.size===2){const p=[...touchPointers.values()];const distance=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);if(previousPinch>0&&distance>4){const rMin=window.__mascotFocusMode?1.65:2.1,rMax=window.__mascotFocusMode?6.8:22.0;radius=Math.max(rMin,Math.min(rMax,radius*previousPinch/distance));lastManualAt=performance.now();}previousPinch=distance;e.stopImmediatePropagation();}},true);
function endTouch(e){if(touchPointers.size>1){pressPoint=null;tabletPress=null;e.stopImmediatePropagation();}touchPointers.delete(e.pointerId);previousPinch=0;drag=false;}
renderer.domElement.addEventListener('pointerup',endTouch,true);renderer.domElement.addEventListener('pointercancel',endTouch,true);
renderer.domElement.setAttribute('aria-label','Interactive 3D showroom. Drag to orbit, pinch or scroll to zoom. Use division buttons to focus a counter.');renderer.domElement.setAttribute('role','img');
$$('.view-controls button,.environment-toggle button,.accessory-controls button,nav button').forEach(b=>{if(!b.title)b.title=b.textContent.trim();});
$('#tabletDialog').setAttribute('aria-label','ArtViSiON touchscreen catalogue');$('#modal').setAttribute('aria-label','Start a project');
// Dialogs close by Escape, their close button or a tap on the backdrop.
$$('dialog').forEach(dialog=>{dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});});
$('#tabletTabs').addEventListener('click',e=>{e.target.closest('button')?.scrollIntoView({block:'nearest',inline:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});});
$('#tabletResults').addEventListener('click',e=>{if(e.target.closest('[data-tablet-item]')){document.body.classList.remove('tools-open');mobileTools.setAttribute('aria-expanded','false');mobileTools.textContent='☷ Tools';notify('Display selected · Reset returns to the full showroom');}});
$('#resetView').addEventListener('click',()=>notify('Full showroom view restored'));
$('#mobileReset').addEventListener('click',()=>notify('Full showroom view restored'));
$('#dimension').addEventListener('click',()=>{document.body.classList.remove('tools-open');mobileTools.setAttribute('aria-expanded','false');mobileTools.textContent='☷ Tools';});
let portraitMode=innerWidth<700;
function adaptCamera(){const isNarrow=innerWidth<700;if(!focusTween&&cameraTarget.distanceTo(new THREE.Vector3(0,1,-.55))<.05){radius=environment.visible?(isNarrow?15.5:10.8):(isNarrow?9:6.7);elev=isNarrow?.48:.43;}portraitMode=isNarrow;resize();}
window.addEventListener('resize',adaptCamera);window.addEventListener('orientationchange',()=>requestAnimationFrame(adaptCamera));adaptCamera();
// Reduced motion respects device accessibility preferences.
if(matchMedia('(prefers-reduced-motion: reduce)').matches){auto=false;orbit.classList.remove('selected');}
window.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName)||document.querySelector('dialog[open]'))return;if(e.key==='Escape'){if(document.body.classList.contains('av-pseudo-fs')){document.body.classList.remove('av-pseudo-fs');$('#av-fs-btn')?.classList.remove('active');setTimeout(resize,60);return;}if(document.body.classList.contains('cinema')){document.body.classList.remove('cinema');return;}if(window.__mascotFocusMode&&window.__avExitMascotFocus){window.__avExitMascotFocus();return;}document.body.classList.remove('tools-open');if(dimensionsOn)toggleDimensions(false);}if(e.key==='+'||e.key==='='){focusTween=null;radius=Math.max(1.1,radius*.9);}if(e.key==='-'){focusTween=null;radius=Math.min(23,radius*1.1);}});
// Empty-state feedback in the tablet catalogue.
const tabletEmptyObserver=new MutationObserver(()=>{const results=$('#tabletResults');if(!results.querySelector('[data-tablet-item]')&&!results.querySelector('.tablet-empty')){const empty=document.createElement('p');empty.className='tablet-empty';empty.textContent='No matching services or products in this division. Try another keyword or division.';results.prepend(empty);}});tabletEmptyObserver.observe($('#tabletResults'),{childList:true});

// Whole-installation exploded assembly. Original transforms are saved, never accumulated.
const assemblyRecords=[];let separation=1,assemblyProgress=0;
function registerPart(object,offset){assemblyRecords.push({object,home:object.position.clone(),offset:new THREE.Vector3(...offset)});}
model.children.forEach(object=>{if(bays.includes(object))return;if(object===halo){registerPart(object,[0,.85,0]);return;}if(object===accessories){registerPart(object,[0,.65,.25]);return;}if(object===screenGroup){registerPart(object,[0,1.0,.65]);return;}const y=object.position.y;if(y<.03)return;if(y<.17)registerPart(object,[0,0,0]);else if(y>.95&&y<1.1)registerPart(object,[0,.48,0]);else if(y>1.3)registerPart(object,[Math.sign(object.position.x)*.24,.5,-.12]);});
bays.forEach((bay,i)=>{registerPart(bay,[(i-2)*.25,.16,0]);bay.children.forEach(part=>{if(part.position.y>.59)registerPart(part,[0,part.position.y>.94?.35:.19,part.material===glass?.12:0]);});});
worlds.forEach((world,i)=>{const [x,z]=positions[i];registerPart(world,[x*.27,0,(z+.5)*.20]);world.children.forEach(part=>{const y=part.position.y;if(part.isGroup){registerPart(part,[0,.63,-.12]);}else if(y>1.3){registerPart(part,[0,.63,-.12]);}else if(y>.62){registerPart(part,[0,.4,.02]);}else if(y>.55){registerPart(part,[0,.20,0]);}else if(y>.1){registerPart(part,[0,.09,0]);}});});
// Suspended lighting and both upward support rods separate as a lighting assembly.
environment.children.forEach(part=>{if(worlds.includes(part))return;if(part.position.y>2.8)registerPart(part,[0,.9,0]);});
// Accessories spread apart on a second presentation plane, rather than overlapping.
registerPart(aStand,[.22,.15,.06]);registerPart(qrStand,[-.16,.12,.03]);registerPart(cardHolder,[-.08,.04,.15]);registerPart(brochure,[0,.2,.04]);
const assemblyPanel=document.createElement('div');assemblyPanel.className='assembly-panel hidden';assemblyPanel.innerHTML='<div><b>EXPLODED ASSEMBLY</b><span>All 6 counters + lighting + tablet</span></div><label for="assemblySlider">Separation <output id="assemblyAmount">100%</output></label><input id="assemblySlider" type="range" min="20" max="130" value="100" aria-label="Exploded assembly separation"><p>01 Plinth & base → 02 Cabinet → 03 Sample gallery → 04 Worktop → 05 Technology & accessories → 06 Lighting</p><button id="reassemble">↶ Reassemble everything</button><small>Presentation view only · not an installation or engineering sequence.</small>';
$('.workspace').appendChild(assemblyPanel);
$('#assemblySlider').oninput=e=>{separation=+e.target.value/100;$('#assemblyAmount').textContent=e.target.value+'%';};$('#reassemble').onclick=()=>setExploded(false);
function setExploded(value){exploded=value;if(dimensionsOn)toggleDimensions(false);$('#explode').classList.toggle('selected',value);$('#explode').textContent=value?'◇ Reassemble':'◇ Explode all';$('#explode').setAttribute('aria-pressed',String(value));assemblyPanel.classList.toggle('hidden',!value);if(value){worlds.forEach(g=>g.scale.setScalar(1));focusTween={center:new THREE.Vector3(0,1.25,0.25),radius:environment.visible?(innerWidth<700?14.5:10.4):(innerWidth<700?9.6:7.0),elev:.28};auto=false;orbit.classList.remove('selected');document.body.classList.remove('tools-open');$('#toggleTools').setAttribute('aria-expanded','false');$('#toggleTools').textContent='☷ Tools';notify('All counters separated · adjust the separation slider');}else{resetFocus();notify('Reassembling all counters');}}
function updateAssembly(dt){if(typeof assemblyProgress==='undefined'||(!exploded&&assemblyProgress===0))return;const smoothing=1-Math.exp(-dt*6);assemblyProgress+=((exploded?separation:0)-assemblyProgress)*smoothing;assemblyRecords.forEach(({object,home,offset})=>{object.position.copy(home).addScaledVector(offset,assemblyProgress);});if(window.__syncOwlExplode)window.__syncOwlExplode(assemblyProgress);if(!exploded&&assemblyProgress<.001){assemblyProgress=0;assemblyRecords.forEach(({object,home})=>object.position.copy(home));}if(!exploded){assemblyPanel.classList.add('hidden');$('#explode').textContent='◇ Explode all';$('#explode').classList.remove('selected');$('#explode').setAttribute('aria-pressed','false');}}
$('#explode').textContent='◇ Explode all';$('#explode').title='Explode every counter, tablet, accessory and lighting assembly';

// Original 21-product catalogue, restored as individual physical drawer miniatures.
/* Unused sample-world labels already omitted during creation. */
const drawerGlass=new THREE.MeshPhysicalMaterial({color:0xd5edff,transparent:true,opacity:.15,roughness:.08,metalness:.05,side:THREE.DoubleSide,depthWrite:false});
const drawerRail=new THREE.MeshStandardMaterial({color:0x8896a7,metalness:.8,roughness:.25});
const productGroups=[];const drawers=[];
function createMiniProduct(name,index,parent,x,z,scale=1){
const g=new THREE.Group();g.position.set(x,.025,z);g.scale.setScalar(scale);g.userData.productName=name;parent.add(g);productGroups.push(g);
const P=(w,h,d,m,a=0,b=0,c=0)=>box(w,h,d,m,a,b,c,g),C=(r,h,m,a=0,b=0,c=0)=>cyl(r,h,m,a,b,c,g);
createMiniProduct.shared??={rubber:new THREE.MeshStandardMaterial({color:0x171a20,roughness:.93}),chrome:new THREE.MeshStandardMaterial({color:0xc5ced9,metalness:.95,roughness:.19}),paint:new THREE.MeshStandardMaterial({color:0xf5f5f2,metalness:.12,roughness:.28}),red:new THREE.MeshStandardMaterial({color:0xcd1328,metalness:.22,roughness:.3}),windowMat:new THREE.MeshStandardMaterial({color:0x497080,metalness:.45,roughness:.12})};const {rubber,chrome,paint,red,windowMat}=createMiniProduct.shared;const n=name.toLowerCase();
function print(kind='brand'){createMiniProduct.textureCache??={};const key=kind;let mat=createMiniProduct.textureCache[key];if(mat)return mat;const canvas=document.createElement('canvas');canvas.width=512;canvas.height=640;const t=canvas.getContext('2d');t.fillStyle=kind==='sale'?'#bd0b20':kind==='art'?'#eee4cd':'#f7f7f3';t.fillRect(0,0,512,640);if(kind==='art'){t.fillStyle='#273b44';t.beginPath();t.arc(250,265,150,0,Math.PI*2);t.fill();t.fillStyle='#bf6246';t.fillRect(85,320,330,240);t.fillStyle='#e1bb70';t.beginPath();t.arc(345,180,75,0,Math.PI*2);t.fill();t.strokeStyle='#e4d5b9';t.lineWidth=13;for(let i=0;i<5;i++){t.beginPath();t.arc(180,350,45+i*25,Math.PI,Math.PI*2);t.stroke();}}else{t.fillStyle=kind==='sale'?'#ffead5':'#d5122c';t.fillRect(0,0,512,105);t.fillStyle=kind==='sale'?'#fff':'#15252d';t.font='bold 46px Arial';t.fillText(kind==='sale'?'SALE / 50%':'ArtViSiON',35,180);t.font='24px Arial';t.fillText(kind==='sale'?'MAKE IT YOURS':'YOUR VISION.',36,227);t.fillText(kind==='sale'?'LIMITED EDITION':'OUR CREATION.',36,266);for(let i=0;i<4;i++){t.fillStyle=['#c2a377','#314651','#d3172c','#dfdcd0'][i];t.fillRect(38+i*110,320,86,180-i*20);}t.fillStyle=kind==='sale'?'#fff':'#344b58';t.font='20px Arial';t.fillText('DESIGN / BUILD / INSPIRE',35,576);}
const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;mat=new THREE.MeshStandardMaterial({map:tex,roughness:kind==='fabric'?.95:.48,metalness:0});createMiniProduct.textureCache[key]=mat;return mat;}
function poster(w,h,a,b,c,kind='brand'){return P(w,h,.0015,print(kind),a,b,c);}
function wheel(a,b,c){const tire=C(.022,.014,rubber,a,b,c);tire.rotation.x=Math.PI/2;const hub=C(.012,.015,chrome,a,b,c);hub.rotation.x=Math.PI/2;}
function bolts(a,b,c,count=4){for(let j=0;j<count;j++){const bolt=C(.002,.002,chrome,a+j*.018,b,c);bolt.rotation.x=Math.PI/2;}}
function foot(a,c){P(.025,.013,.025,rubber,a,.009,c);}
function frame(w,h,a,b,c){P(w+.012,h+.012,.011,chrome,a,b,c);poster(w,h,a,b,c+.007,n.includes('sale')?'sale':n.includes('art')?'art':'brand');}
if(n.includes('vehicle')){
P(.19,.072,.09,paint,-.02,.069,0);P(.067,.067,.09,red,.099,.063,0);P(.06,.025,.083,paint,.09,.106,0);P(.045,.028,.002,windowMat,.102,.095,.046);P(.015,.026,.002,windowMat,.058,.096,.046);poster(.16,.049,-.025,.078,.046);P(.14,.002,.002,chrome,-.025,.048,.048);P(.008,.004,.003,chrome,.075,.068,.048);P(.018,.016,.002,glow,.125,.047,.047);P(.024,.01,.095,chrome,.13,.026,0);for(const a of [-.078,.093])for(const c of [-.046,.046])wheel(a,.027,c);P(.012,.002,.016,dark,.115,.089,.061);
}else if(n.includes('cnc')){
P(.22,.055,.16,dark,0,.04,0);P(.205,.01,.15,chrome,0,.072,0);for(let j=0;j<9;j++)P(.19,.002,.003,dark,0,.078,-.062+j*.015);for(const a of [-.105,.105]){P(.012,.075,.015,chrome,a,.105,-.025);P(.01,.008,.15,chrome,a,.085,0);}P(.22,.026,.028,red,0,.15,-.025);P(.035,.065,.035,paint,.02,.122,-.025);C(.008,.035,chrome,.02,.085,-.025);P(.045,.03,.015,dark,.13,.1,.04);poster(.035,.023,.13,.1,.049);for(const a of [-.09,.09])for(const c of [-.06,.06])foot(a,c);
}else if(n.includes('printer')){
P(.225,.075,.09,paint,0,.13,-.025);P(.205,.012,.07,dark,0,.105,.03);for(const a of [-.09,.09]){P(.016,.11,.022,chrome,a,.055,-.025);P(.045,.012,.11,dark,a,.012,-.025);}for(const y of [.08,.105]){const roll=C(.016,.19,chrome,0,y,.029);roll.rotation.z=Math.PI/2;}const media=poster(.175,.09,0,.062,.052);media.rotation.x=-.2;P(.031,.022,.004,navy,.079,.14,.022);bolts(-.07,.15,.023,4);
}else if(n.includes('acrylic')){
P(.17,.014,.095,dark,0,.01,0);P(.165,.004,.09,chrome,0,.02,0);const letter=new THREE.Mesh(aGeometry,n.includes('monument')?paint:red);letter.position.set(0,.026,-.012);g.add(letter);const edge=new THREE.LineSegments(new THREE.EdgesGeometry(aGeometry),new THREE.LineBasicMaterial({color:0xf62035}));edge.position.copy(letter.position);g.add(edge);if(n.includes('monument')){const rim=new THREE.Mesh(new THREE.TorusGeometry(.073,.0025,8,48),glow);rim.rotation.x=-Math.PI/2;rim.position.y=.026;g.add(rim);}
}else if(n.includes('gate')){
for(const a of [-.095,.095]){P(.027,.17,.035,dark,a,.095,0);P(.034,.009,.05,chrome,a,.014,0);P(.012,.135,.002,red,a,.105,.019);}P(.226,.047,.04,dark,0,.2,0);poster(.205,.035,0,.201,.022);P(.19,.003,.025,glow,0,.174,0);bolts(-.093,.17,.021,2);
}else if(n.includes('canopy')){
for(const a of [-.1,.1])for(const c of [-.065,.065]){P(.006,.15,.006,chrome,a,.09,c);foot(a,c);}const roof=new THREE.Mesh(new THREE.ConeGeometry(.15,.065,4),print('fabric'));roof.rotation.y=Math.PI/4;roof.scale.z=.8;roof.position.y=.2;g.add(roof);P(.215,.032,.155,red,0,.168,0);poster(.19,.025,0,.168,.08);
}else if(n.includes('stall')||n.includes('kiosk')){
const kiosk=n.includes('kiosk');P(.235,.012,.17,chrome,0,.01,0);for(const a of [-.10,.10])P(.009,.20,.009,chrome,a,.115,-.066);P(.23,.035,.09,paint,0,.225,-.035);poster(.213,.028,0,.226,.012);P(.21,.16,.012,paint,0,.118,-.074);poster(.185,.135,0,.12,-.066);P(.17,.075,.075,paint,0,.055,.034);poster(.15,.06,0,.058,.074);P(.19,.009,.09,chrome,0,.097,.034);if(kiosk){for(let row=0;row<2;row++){P(.075,.006,.045,chrome,.06,.13+row*.04,-.035);for(let j=0;j<3;j++)C(.008,.025,j%2?red:paint,.032+j*.025,.145+row*.04,-.025);}}else{P(.05,.08,.006,dark,-.061,.14,-.062);P(.04,.065,.002,navy,-.061,.14,-.057);}
}else if(n.includes('owl')){
C(.055,.014,dark,0,.014,0);C(.007,.14,chrome,0,.09,0);const body=new THREE.Mesh(new THREE.SphereGeometry(.049,24,16),paint);body.position.y=.195;body.scale.set(1,1.2,.6);g.add(body);for(const a of [-.022,.022]){const eye=C(.017,.006,chrome,a,.208,.03);eye.rotation.x=Math.PI/2;const pupil=C(.009,.008,dark,a,.208,.034);pupil.rotation.x=Math.PI/2;const ear=new THREE.Mesh(new THREE.ConeGeometry(.016,.034,3),paint);ear.position.set(a,.251,0);g.add(ear);}P(.14,.027,.009,red,0,.127,.01);poster(.12,.022,0,.127,.016);
}else if(n.includes('totem')){
C(.05,.012,chrome,0,.01,0);P(.073,.23,.055,dark,0,.131,0);for(let j=0;j<4;j++){P(.064,.042,.004,j%2?paint:red,0,.056+j*.05,.031);label('ABCDE'[j],.04,0,.056+j*.05,.035,g);}P(.08,.009,.063,chrome,0,.25,0);
}else if(n.includes('round')){
C(.045,.012,chrome,0,.01,0);P(.008,.14,.008,chrome,0,.083,0);const disk=C(.075,.025,chrome,0,.19,0);disk.rotation.x=Math.PI/2;const face=C(.068,.027,glow,0,.19,0);face.rotation.x=Math.PI/2;label('AV',.1,0,.19,.016,g);bolts(-.018,.126,.018,3);
}else if(n.includes('banner')||n.includes('standee')){
const banner=n.includes('banner');P(.135,.014,.065,chrome,0,.012,0);for(const a of [-.045,.045])P(.012,.006,.09,chrome,a,.005,0);P(.006,.218,.006,chrome,banner?-.052:0,.125,-.012);const cloth=poster(.11,.19,0,.135,0,'fabric');P(.118,.005,.007,chrome,0,.233,0);if(banner)P(.07,.005,.007,chrome,-.022,.234,0);
}else if(n.includes('paper')){
for(let j=0;j<5;j++){const sheet=poster(.155,.115,0,.018+j*.003,0,j===4?'art':'brand');sheet.rotation.x=-Math.PI/2;sheet.rotation.z=j*.08;}frame(.065,.095,.069,.06,-.04);P(.07,.004,.035,chrome,.069,.012,-.03);
}else if(n.includes('acp')){
P(.215,.165,.035,dark,0,.095,0);for(let j=0;j<4;j++)P(.001,.156,.002,chrome,-.103+j*.069,.096,.019);P(.001,.001,.002,chrome,0,.08,.02);P(.199,.042,.018,paint,0,.14,.025);label('ArtViSiON',.18,0,.142,.035,g);for(const a of [-.08,0,.08]){P(.004,.02,.026,chrome,a,.197,.01);P(.022,.008,.024,dark,a,.19,.025);}
}else if(n.includes('window')){
for(const a of [-.105,.105])P(.008,.21,.01,chrome,a,.12,0);P(.22,.009,.01,chrome,0,.225,0);P(.22,.009,.11,chrome,0,.016,0);P(.20,.195,.003,windowMat,0,.12,.001);poster(.115,.13,0,.135,.005,'sale');for(const a of [-.065,.065])P(.045,.055,.045,paint,a,.05,-.025);
}else if(n.includes('canvas')||n.includes('art')){
P(.175,.16,.014,n.includes('wall')?dark:metal,0,.10,0);poster(.157,.142,0,.10,.009,'art');for(const a of [-.055,.055]){const leg=P(.006,.13,.006,chrome,a,.065,-.02);leg.rotation.x=-.18;}P(.185,.007,.025,chrome,0,.025,.012);
}else{
P(.18,.185,.025,chrome,0,.105,0);poster(.167,.172,0,.105,.015,n.includes('led')?'sale':'brand');if(n.includes('led')){const screen=g.children[g.children.length-1];screen.material=print('sale').clone();screen.material.emissive.set('#ffffff');screen.material.emissiveMap=screen.material.map;screen.material.emissiveIntensity=.25;}for(const a of [-.06,.06]){P(.01,.025,.01,chrome,a,.012,0);P(.04,.006,.065,chrome,a,.003,0);}bolts(-.069,.19,.017,4);
}
return g;}

worlds.forEach((world,i)=>{world.children.forEach(part=>{if(part.isMesh&&part.geometry.type==='CylinderGeometry'&&Math.abs(part.position.y-.33)<.01){part.material=drawerGlass;}});
const shell=new THREE.Group();shell.userData.drawerShell=true;world.add(shell);box(1.01,.012,.65,drawerRail,0,.14,.065,shell);box(1.01,.012,.65,drawerRail,0,.51,.065,shell);for(const x of [-.5,.5]){box(.014,.36,.65,drawerRail,x,.325,.065,shell);box(.008,.27,.62,drawerGlass,x,.325,.065,shell);}box(.98,.32,.008,drawerGlass,0,.325,-.255,shell);
const drawer=new THREE.Group();drawer.position.set(0,.175,.08);drawer.userData.drawerIndex=i;world.add(drawer);
box(.94,.012,.54,drawerGlass,0,0,0,drawer);box(.94,.012,.54,metal,0,-.012,0,drawer);for(const x of [-.46,.46])box(.008,.25,.54,drawerGlass,x,.125,0,drawer);const front=box(.95,.27,.012,drawerGlass,0,.135,.279,drawer);front.userData.drawerHandle=i;
const handle=box(.22,.025,.028,drawerRail,0,.17,.30,drawer);handle.userData.drawerHandle=i;
const trayTags=['01 · PRINT','02 · SIGN','03 · CRAFT','04 · FINISH','05 · BUILD'];const pullLabel=text(trayTags[i]||'SAMPLES',.34,.042,0,.215,.301,'#17212f',drawer);pullLabel.userData.drawerHandle=i;
for(const x of [-.485,.485])box(.012,.015,.53,drawerRail,x,.02,0,drawer);
const list=data[i].products;list.forEach((name,j)=>{const cols=list.length>4?3:2;const rows=Math.ceil(list.length/cols);const x=(j%cols-(cols-1)/2)*(.84/cols);const z=(Math.floor(j/cols)-(rows-1)/2)*.245;createMiniProduct(name,j,drawer,x,z,list.length>4?.80:.94);});
drawers.push({group:drawer,home:drawer.position.clone(),open:false,progress:0});});
function updateGlassDrawers(dt){if(typeof drawers==='undefined')return;const k=1-Math.exp(-dt*8);drawers.forEach(d=>{if(Math.abs((d.open?1:0)-d.progress)<.001&&!exploded&&assemblyProgress===0)return;d.progress+=((d.open?1:0)-d.progress)*k;d.group.position.copy(d.home);d.group.position.z+=d.progress*.61;d.group.position.y+=assemblyProgress*.12;});}
function toggleDrawer(i,force){const d=drawers[i];d.open=typeof force==='boolean'?force:!d.open;notify(data[i].name+' glass drawer '+(d.open?'opened':'closed'));select(i);if(d.open){focusItem(worlds[i],i,data[i].name+' / original product drawer');}refreshDrawerButtons();}
const drawerControls=document.createElement('div');drawerControls.className='drawer-controls';drawerControls.innerHTML='<b>GLASS SAMPLE DRAWERS</b><div id="drawerButtons"></div><button id="allDrawers">Open all drawers</button>';
$('.workspace').appendChild(drawerControls);
function refreshDrawerButtons(){$('#drawerButtons').innerHTML=drawers.map((d,i)=>`<button data-drawer="${i}" aria-pressed="${d.open}">${'ABCDE'[i]} <span>${d.open?'Close':'Open'}</span></button>`).join('');$('#allDrawers').textContent=drawers.every(d=>d.open)?'Close all drawers':'Open all drawers';}
$('#drawerButtons').onclick=e=>{const b=e.target.closest('[data-drawer]');if(b){if(environment.visible)toggleDrawer(+b.dataset.drawer);else toggleMainDrawer(+b.dataset.drawer);}};$('#allDrawers').onclick=()=>{if(!environment.visible){const open=!mainDocumentDrawers.every(d=>d.open);mainDocumentDrawers.forEach(d=>d.open=open);refreshMainDrawerControls();resetFocus();return;}const open=!drawers.every(d=>d.open);drawers.forEach(d=>d.open=open);refreshDrawerButtons();resetFocus();notify(open?'All five glass drawers opened':'All drawers closed');};refreshDrawerButtons();
let drawerPress=null;renderer.domElement.addEventListener('pointerdown',e=>drawerPress=[e.clientX,e.clientY],true);renderer.domElement.addEventListener('pointerup',e=>{if(window.__mascotFocusMode)return;if(!drawerPress||touchPointers.size>1||Math.hypot(e.clientX-drawerPress[0],e.clientY-drawerPress[1])>6)return;const rect=renderer.domElement.getBoundingClientRect();picker.setFromCamera(new THREE.Vector2((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1),camera);const hits=picker.intersectObjects(drawers.map(d=>d.group),true);if(!hits.length||!environment.visible)return;let object=hits[0].object;if(object.userData.drawerHandle!==undefined){toggleDrawer(object.userData.drawerHandle);e.stopImmediatePropagation();return;}let product=object;while(product.parent&&!product.userData.productName&&product.userData.drawerIndex===undefined)product=product.parent;if(product.userData.productName){const i=drawers.findIndex(d=>{let p=product;while(p){if(p===d.group)return true;p=p.parent;}return false;});if(i>=0){focusItem(product,i,product.userData.productName);e.stopImmediatePropagation();return;}}const g=object;let parent=g;while(parent.parent&&parent.userData.drawerIndex===undefined)parent=parent.parent;if(parent.userData.drawerIndex!==undefined){toggleDrawer(parent.userData.drawerIndex);e.stopImmediatePropagation();}},true);
// Include newly-added drawer catalogue in tablet product interactions.
$('#tabletResults').addEventListener('click',e=>{const b=e.target.closest('[data-tablet-item="product"]');if(!b)return;const name=data[tabletDivision].products[+b.dataset.itemIndex];const product=productGroups.find(p=>p.userData.productName===name);if(product){drawers[tabletDivision].open=true;refreshDrawerButtons();focusItem(worlds[tabletDivision],tabletDivision,name+' / drawer sample');}});
// Mirror the complete original catalogue inside the front main counter's five vitrines.
bays.forEach((bay,i)=>{const replace=bay.children.filter(part=>part.position.y>.6&&part.position.y<.94&&part.material!==glass&&!(part.geometry?.type==='BoxGeometry'&&part.geometry.parameters.width<.02));replace.forEach(part=>bay.remove(part));const rack=new THREE.Group();rack.position.y=.61;bay.add(rack);data[i].products.forEach((name,j)=>{const cols=data[i].products.length>4?3:2;const rows=Math.ceil(data[i].products.length/cols);createMiniProduct(name,j,rack,(j%cols-(cols-1)/2)*(.51/cols),(Math.floor(j/cols)-(rows-1)/2)*.24,.53);});registerPart(rack,[0,.19,0]);});

// Round pedestal restored: compact elevated drawer fits inside the circular footprint.
worlds.forEach((world,i)=>{const squareShell=world.children.find(o=>o.userData.drawerShell);if(squareShell)world.remove(squareShell);const roundBase=new THREE.Group();world.add(roundBase);ring(.65,.65,.145,.018,drawerRail,roundBase);ring(.645,.645,.505,.014,drawerRail,roundBase);const roundWall=new THREE.Mesh(new THREE.CylinderGeometry(.635,.635,.34,96,1,true),drawerGlass);roundWall.position.y=.325;roundBase.add(roundWall);for(const angle of [-Math.PI/4,Math.PI/4,Math.PI*.75,Math.PI*1.25]){box(.012,.34,.012,drawerRail,Math.cos(angle)*.63,.325,Math.sin(angle)*.63,roundBase);}registerPart(roundBase,[0,.06,0]);const d=drawers[i];d.group.scale.set(1,1,1);d.home.y=.205;d.home.z=.08;d.group.position.copy(d.home);});

// Sharp selected counter over a softly blurred environment (independent render pass).
let isolationRoot=null,isolationCopies=[];
const isolatedScene=new THREE.Scene();
let isolateRenderer;try{isolateRenderer=new THREE.WebGLRenderer({alpha:true,antialias:true});isolateRenderer.setClearColor(0x000000,0);isolateRenderer.setPixelRatio(Math.min(devicePixelRatio||1,isCompactDevice?1.75:2.25));}catch{isolateRenderer={domElement:document.createElement('canvas'),setClearColor(){},setPixelRatio(){},getPixelRatio:()=>1,setSize(){},render(){},outputColorSpace:renderer.outputColorSpace,toneMapping:renderer.toneMapping,toneMappingExposure:renderer.toneMappingExposure};}isolateRenderer.outputColorSpace=renderer.outputColorSpace;isolateRenderer.toneMapping=renderer.toneMapping;isolateRenderer.toneMappingExposure=renderer.toneMappingExposure;
isolateRenderer.domElement.className='isolated-counter-canvas';isolateRenderer.domElement.setAttribute('aria-hidden','true');host.appendChild(isolateRenderer.domElement);
renderer.domElement.classList.add('environment-canvas');
const isolatedLights=new THREE.Group();scene.children.filter(o=>o.isLight).forEach(light=>{const copy=light.clone();copy.castShadow=false;isolatedLights.add(copy);});isolatedScene.add(isolatedLights);
const exitIsolation=document.createElement('button');exitIsolation.className='exit-isolation hidden';exitIsolation.textContent='↶ Show full environment';exitIsolation.onclick=()=>{clearCounterIsolation();resetFocus();};$('.workspace').appendChild(exitIsolation);
function clearCounterIsolation(){if(typeof isolationRoot==='undefined')return;isolationRoot=null;document.body.classList.remove('counter-isolated');exitIsolation.classList.add('hidden');isolateRenderer.clear();isolationCopies.forEach(({copy})=>isolatedScene.remove(copy));isolationCopies=[];}
function setCounterIsolation(object){if(typeof isolationRoot==='undefined')return;let root=object;while(root&&!worlds.includes(root)&&root!==model)root=root.parent;if(!root)return;if(root===isolationRoot)return;clearCounterIsolation();isolationRoot=root;root.traverse(source=>{if(!source.isMesh&&!source.isLine&&!source.isLineSegments)return;const copy=source.clone(false);copy.matrixAutoUpdate=false;copy.castShadow=false;copy.receiveShadow=false;copy.frustumCulled=false;isolatedScene.add(copy);isolationCopies.push({source,copy});});document.body.classList.add('counter-isolated');exitIsolation.classList.remove('hidden');}
function renderCounterIsolation(){if(typeof isolationRoot==='undefined'||!isolationRoot)return;const width=host.clientWidth,height=host.clientHeight;const canvas=isolateRenderer.domElement;if(canvas.width!==Math.round(width*isolateRenderer.getPixelRatio())||canvas.height!==Math.round(height*isolateRenderer.getPixelRatio()))isolateRenderer.setSize(width,height);isolationCopies.forEach(({source,copy})=>{copy.matrix.copy(source.matrixWorld);let ancestor=source,visible=true;while(ancestor&&ancestor!==scene){if(!ancestor.visible){visible=false;break;}ancestor=ancestor.parent;}copy.visible=visible;});isolateRenderer.render(isolatedScene,camera);}
$('#showroom').addEventListener('click',clearCounterIsolation);$('#counterOnly').addEventListener('click',clearCounterIsolation);$('#explode').addEventListener('click',clearCounterIsolation);
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]'))clearCounterIsolation();});

// Execution drawer: animated neon fabrication sample + miniature disco-light fixture.
const executionEffects=new THREE.Group();executionEffects.userData.productName='Neon & disco lighting demonstration';drawers[4].group.add(executionEffects);
const neonSample=new THREE.Group();neonSample.position.set(0,.024,-.225);executionEffects.add(neonSample);
box(.235,.15,.008,dark,0,.085,0,neonSample);
const neonMat=new THREE.MeshStandardMaterial({color:0xff35d3,emissive:0xff15c4,emissiveIntensity:2.8,roughness:.2});
function neonTube(points,material=neonMat){const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,40,.0033,8,false),material);neonSample.add(mesh);return mesh;}
// Continuous handmade neon "AV" tubes, raised from their black acrylic backing.
neonTube([[-.085,.04,.01],[-.055,.132,.01],[-.025,.04,.01]]);neonTube([[-.073,.075,.01],[-.038,.075,.01]]);neonTube([[.005,.13,.01],[.04,.04,.01],[.078,.13,.01]]);
const rimNeonMat=new THREE.MeshStandardMaterial({color:0x33dfff,emissive:0x00cfff,emissiveIntensity:2.2});
neonTube([[-.105,.025,.011],[-.107,.145,.011],[.102,.145,.011],[.105,.025,.011]],rimNeonMat);
const discoFixture=new THREE.Group();discoFixture.position.set(0,.018,.16);executionEffects.add(discoFixture);
cyl(.05,.018,dark,0,.015,0,discoFixture);cyl(.042,.009,metal,0,.029,0,discoFixture);
const discoHead=new THREE.Group();discoHead.position.y=.06;discoFixture.add(discoHead);
const discoBody=new THREE.Mesh(new THREE.SphereGeometry(.038,16,10),dark);discoBody.scale.y=.7;discoHead.add(discoBody);
const lensMaterials=[],discoBeams=[];
for(let i=0;i<6;i++){const hue=i/6;const color=new THREE.Color().setHSL(hue,1,.55);const lensMat=new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:3});lensMaterials.push(lensMat);const a=i*Math.PI/3;const lens=new THREE.Mesh(new THREE.SphereGeometry(.009,10,8),lensMat);lens.position.set(Math.sin(a)*.034,.005,Math.cos(a)*.034);discoHead.add(lens);const beamMat=new THREE.MeshBasicMaterial({color,transparent:true,opacity:.1,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});const beam=new THREE.Mesh(new THREE.ConeGeometry(.035,.23,20,1,true),beamMat);const direction=new THREE.Vector3(Math.sin(a),.4,Math.cos(a)).normalize();beam.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),direction.clone().negate());beam.position.copy(direction.multiplyScalar(.14));discoHead.add(beam);discoBeams.push(beam);}
const edgeStrip=new THREE.Group();executionEffects.add(edgeStrip);for(const x of [-.435,.435])box(.003,.004,.46,rimNeonMat,x,.004,0,edgeStrip);box(.87,.004,.003,rimNeonMat,0,.004,.245,edgeStrip);
let neonEnabled=true,discoEnabled=true;
const lightingControls=document.createElement('div');lightingControls.className='execution-light-controls';lightingControls.innerHTML='<small>EXECUTION DRAWER · LIGHTING DEMO</small><div><button id="neonToggle" aria-pressed="true">Neon: On</button><button id="discoToggle" aria-pressed="true">Disco: On</button></div>';$('.drawer-controls').appendChild(lightingControls);
$('#neonToggle').onclick=()=>{neonEnabled=!neonEnabled;$('#neonToggle').textContent='Neon: '+(neonEnabled?'On':'Off');$('#neonToggle').setAttribute('aria-pressed',String(neonEnabled));};
$('#discoToggle').onclick=()=>{discoEnabled=!discoEnabled;$('#discoToggle').textContent='Disco: '+(discoEnabled?'On':'Off');$('#discoToggle').setAttribute('aria-pressed',String(discoEnabled));};
const gentleLighting=matchMedia('(prefers-reduced-motion: reduce)').matches;
function updateExecutionEffects(dt,time){if(typeof executionEffects==='undefined')return;const active=drawers[4].progress>.12;executionEffects.visible=active;neonSample.visible=neonEnabled;edgeStrip.visible=neonEnabled;discoFixture.visible=discoEnabled;if(!active)return;const pulse=gentleLighting?1:.85+.15*Math.sin(time*1.8);neonMat.emissiveIntensity=2.8*pulse;rimNeonMat.emissiveIntensity=2.2*pulse;if(discoEnabled&&!gentleLighting)discoHead.rotation.y+=dt*.65;lensMaterials.forEach((material,i)=>{const hue=gentleLighting?i/6:(i/6+time*.045)%1;material.color.setHSL(hue,.9,.55);material.emissive.copy(material.color);discoBeams[i].material.color.copy(material.color);discoBeams[i].material.opacity=gentleLighting?.065:.08+.025*Math.sin(time*1.3+i);});}

// Working acrylic-front business-document drawers in the Counter Only hero counter.
const mainDocumentDrawers=[];
const businessDocumentSets=[['Visiting card','Envelope','Letterhead','ID card','Quotation'],['Brand business card','Corporate envelope','Brand letterhead','Employee badge','Brand guidelines'],['Creative studio card','Presentation folder','Art stationery','Artist ID card','Project proposal'],['Architect business card','Drawing envelope','Project letterhead','Site pass','Invoice'],['Production visiting card','Dispatch envelope','Delivery challan','Staff ID card','Purchase order']];
const acrylicBlack=new THREE.MeshPhysicalMaterial({color:0x080b10,roughness:.2,metalness:.08,clearcoat:1,clearcoatRoughness:.1});
const acrylicRed=new THREE.MeshPhysicalMaterial({color:0xc70824,roughness:.2,metalness:.08,clearcoat:1,clearcoatRoughness:.1});
function documentPrint(title,i){const canvas=document.createElement('canvas');canvas.width=600;canvas.height=800;const c=canvas.getContext('2d');const col=['#171d28','#263e61','#ba0b28','#375e57','#202936'][i];c.fillStyle='#fffdf7';c.fillRect(0,0,600,800);c.fillStyle=col;c.fillRect(0,0,600,100);c.fillStyle='#fff';c.font='bold 43px Arial';c.fillText('ArtViSiON',32,66);c.fillStyle=col;c.font='bold 29px Arial';const words=title.toUpperCase().split(' ');let line='',y=165;for(const word of words){if((line+word).length>21){c.fillText(line,32,y);y+=38;line='';}line+=word+' ';}c.fillText(line,32,y);c.font='21px Arial';c.fillText(data[i].name+' / BUSINESS ESSENTIALS',32,y+48);const isID=/id card|badge|pass/i.test(title);if(isID){c.fillStyle='#d4dfeb';c.fillRect(185,270,230,220);c.fillStyle='#74899f';c.beginPath();c.arc(300,335,50,0,Math.PI*2);c.fill();c.beginPath();c.ellipse(300,455,85,65,0,Math.PI,Math.PI*2);c.fill();c.fillStyle='#263b52';c.fillText('TEAM / ARTVISION',185,535);for(let k=0;k<45;k++){c.fillStyle=k%3===0?'#fff':'#17212f';c.fillRect(100+k*9,650,5,70);}}else{c.fillStyle='#6b7787';for(let k=0;k<9;k++)c.fillRect(34,300+k*37,k%3===0?390:510,5);c.fillStyle=col;c.fillRect(34,685,235,45);c.fillStyle='#fff';c.font='18px Arial';c.fillText('YOUR VISION. OUR CREATION.',45,714);}c.fillStyle=col;c.fillRect(0,770,600,30);const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=_maxAniso;return new THREE.MeshStandardMaterial({map:texture,roughness:.8});}
const tableDrawerLabels=['STATIONERY','BRAND KIT','PORTFOLIO','BLUEPRINTS','DISPATCH'];
const tableDrawerSub=['01 · CARDS & QUOTES','02 · IDENTITY PACK','03 · STUDIO FOLIO','04 · SITE DRAWINGS','05 · JOB SHEETS'];
bays.forEach((bay,i)=>{const drawer=new THREE.Group();drawer.position.set(0,.205,.12);drawer.userData.mainDrawer=i;bay.add(drawer);
box(.55,.018,.57,stone,0,0,0,drawer);for(const x of [-.267,.267])box(.009,.13,.57,metal,x,.065,0,drawer);box(.54,.13,.009,metal,0,.065,-.28,drawer);
const finish=i===2?acrylicRed:(i===0||i===4)?acrylicBlack:metal;
const fascia=box(.57,.35,.018,finish,0,.165,.34,drawer);fascia.userData.mainDrawerHandle=i;
const handle=box(.19,.018,.027,metal,0,.265,.363,drawer);handle.userData.mainDrawerHandle=i;
const labelColor=(i===0||i===2||i===4)?'#f8fafc':'#17212f';const subColor=(i===0||i===2||i===4)?'#e6cf8f':'#475569';const divisionLabel=text(tableDrawerLabels[i],.46,.070,0,.158,.352,labelColor,drawer);divisionLabel.userData.mainDrawerHandle=i;
const hint=text(tableDrawerSub[i],.38,.032,0,.092,.352,subColor,drawer);hint.userData.mainDrawerHandle=i;
const docs=new THREE.Group();docs.position.set(0,.024,-.015);drawer.add(docs);
businessDocumentSets[i].forEach((title,j)=>{const document=new THREE.Group();document.userData.documentTitle=title;document.position.set((j%3-1)*.17,.006+Math.floor(j/3)*.008,(Math.floor(j/3)-.5)*.235);docs.add(document);const id=/id card|badge|pass/i.test(title),card=/card/i.test(title)&&!id,env=/envelope/i.test(title);const w=id?.09:card?.13:.145;const d=id?.145:card?.078:env?.085:.19;box(w,.006,d,id?stone:cream,0,0,0,document);const sheet=new THREE.Mesh(new THREE.PlaneGeometry(w*.97,d*.97),documentPrint(title,i));sheet.rotation.x=-Math.PI/2;sheet.position.y=.0035;document.add(sheet);if(env){const flap=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-w/2,.005,-d/2),new THREE.Vector3(0,.005,0),new THREE.Vector3(w/2,.005,-d/2)]),new THREE.LineBasicMaterial({color:0xa2a9b1}));document.add(flap);}if(id){box(.035,.004,.008,metal,0,.006,-d*.39,document);const strap=box(.012,.002,.1,i===2?acrylicRed:dark,0,.003,-d*.65,document);strap.rotation.y=.18;}});
mainDocumentDrawers.push({group:drawer,home:drawer.position.clone(),open:false,progress:0});});
function updateMainDocumentDrawers(dt){if(typeof mainDocumentDrawers==='undefined')return;const k=1-Math.exp(-dt*7);mainDocumentDrawers.forEach(d=>{if(Math.abs((d.open?1:0)-d.progress)<.001&&!exploded&&assemblyProgress===0)return;d.progress+=((d.open?1:0)-d.progress)*k;d.group.position.copy(d.home);d.group.position.z+=d.progress*.67;d.group.position.y+=assemblyProgress*.09;});}
function refreshMainDrawerControls(){const mainMode=!environment.visible;const list=mainMode?mainDocumentDrawers:drawers;$('.drawer-controls>b').textContent=mainMode?'TABLE DOCUMENT DRAWERS':'ISLAND SAMPLE TRAYS';$('#drawerButtons').innerHTML=list.map((d,i)=>`<button data-drawer="${i}" aria-pressed="${d.open}" title="${mainMode?tableDrawerLabels[i]:'Tray 0'+(i+1)}">0${i+1} <span>${d.open?'Close':'Open'}</span></button>`).join('');$('#allDrawers').textContent=list.every(d=>d.open)?'Close all drawers':'Open all drawers';$('.execution-light-controls').classList.toggle('hidden',mainMode);}
function toggleMainDrawer(i){const d=mainDocumentDrawers[i];d.open=!d.open;select(i);const lbl=tableDrawerLabels[i]||data[i].name;notify(lbl+' drawer '+(d.open?'opened':'closed'));if(d.open)focusItem(model,i,lbl+' / '+tableDrawerSub[i]);refreshMainDrawerControls();}
$('#counterOnly').addEventListener('click',refreshMainDrawerControls);$('#showroom').addEventListener('click',refreshMainDrawerControls);
let mainPress=null;renderer.domElement.addEventListener('pointerdown',e=>mainPress=[e.clientX,e.clientY],true);renderer.domElement.addEventListener('pointerup',e=>{if(window.__mascotFocusMode)return;if(!mainPress||touchPointers.size>1||Math.hypot(e.clientX-mainPress[0],e.clientY-mainPress[1])>6)return;const r=renderer.domElement.getBoundingClientRect();picker.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);const hits=picker.intersectObjects(mainDocumentDrawers.map(d=>d.group),true);if(!hits.length)return;let object=hits[0].object;while(object.parent&&object.userData.mainDrawerHandle===undefined&&!object.userData.documentTitle&&object.userData.mainDrawer===undefined)object=object.parent;if(object.userData.mainDrawerHandle!==undefined){toggleMainDrawer(object.userData.mainDrawerHandle);e.stopImmediatePropagation();return;}if(object.userData.documentTitle){focusItem(object,selected,object.userData.documentTitle);e.stopImmediatePropagation();return;}if(object.userData.mainDrawer!==undefined){toggleMainDrawer(object.userData.mainDrawer);e.stopImmediatePropagation();}},true);

// Supplied original infinity/owl identity: local asset, no generated substitute.
const originalLogoTexture=new THREE.TextureLoader().load('brand-logo.png');originalLogoTexture.colorSpace=THREE.SRGBColorSpace;originalLogoTexture.anisotropy=_maxAniso;
function logoPlaque(parent,w,h,x,y,z){const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:originalLogoTexture,transparent:true,side:THREE.DoubleSide,depthWrite:false}));mesh.position.set(x,y,z);parent.add(mesh);return mesh;}
rotatingA.children.forEach(child=>child.visible=false);logoPlaque(rotatingA,.175,.139,0,.08,.014);
// Brand symbol is also visible on the hero halo and all five gallery-world headers.
logoPlaque(halo,.27,.215,-.86,2.265,.59);
// Division headers deliberately carry no logo symbols.
const tabletHeaderBrand=$('.tablet-top>div');tabletHeaderBrand.insertAdjacentHTML('afterbegin','<img class="tablet-brand-logo" src="brand-logo.png" alt="ArtViSiON logo">');
const brandImage=new Image();brandImage.onload=()=>{tc.fillStyle='#f5f7fb';tc.fillRect(39,22,117,101);tc.drawImage(brandImage,45,28,105,84);tc.fillStyle='#17212f';tc.fillRect(163,15,570,116);tc.fillStyle='#fff';tc.font='bold 57px Arial';tc.fillText('ArtViSiON',185,90);tabletTexture.needsUpdate=true;const processed=new Set();scene.traverse(o=>{const mats=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];mats.forEach(mat=>{const texture=mat.map,canvas=texture?.image;if(!canvas?.getContext||processed.has(canvas))return;processed.add(canvas);const ctx=canvas.getContext('2d');if(canvas.width===600&&canvas.height===800){ctx.fillStyle='#fff';ctx.fillRect(465,110,115,95);ctx.drawImage(brandImage,470,115,105,84);texture.needsUpdate=true;}});});};brandImage.src='brand-logo.png';

// Creative world: a miniature retail window installation, not just a poster.
function creativeWindow(parent,scale=1,x=0,y=.625,z=0){const shop=new THREE.Group();shop.scale.setScalar(scale);shop.position.set(x,y,z);shop.userData.productName='Creative / illuminated retail window display';parent.add(shop);
box(.94,.035,.44,stone,0,.018,0,shop);box(.94,.025,.44,metal,0,.67,0,shop);
for(const a of [-.455,.455])box(.018,.64,.035,dark,a,.34,.20,shop);
box(.90,.61,.012,cream,0,.34,-.215,shop);box(.88,.003,.39,glow,0,.645,0,shop);
box(.89,.58,.005,new THREE.MeshPhysicalMaterial({color:0xd2eaff,transparent:true,opacity:.07,roughness:.03,depthWrite:false}),0,.34,.222,shop);
// Abstract dressed mannequin on a round display plinth.
cyl(.095,.045,metal,-.20,.057,.025,shop);cyl(.009,.12,metal,-.20,.137,.025,shop);
const mannequinGold=creativeWindow.goldMaterial??=new THREE.MeshStandardMaterial({color:0xd4a52f,metalness:.82,roughness:.25});const dress=new THREE.Mesh(new THREE.ConeGeometry(.11,.245,32,1,true),acrylicRed);dress.position.set(-.20,.30,.025);shop.add(dress);const torso=new THREE.Mesh(new THREE.SphereGeometry(.064,20,14),acrylicRed);torso.scale.set(.75,1.4,.5);torso.position.set(-.20,.45,.025);shop.add(torso);const head=new THREE.Mesh(new THREE.SphereGeometry(.039,20,14),mannequinGold);head.position.set(-.20,.565,.025);shop.add(head);
for(const a of [-1,1]){const arm=box(.018,.16,.023,mannequinGold,-.20+a*.065,.43,.025,shop);arm.rotation.z=a*.18;}
// Product podiums with handbag and folded merchandising sample.
box(.17,.16,.17,stone,.19,.115,.03,shop);box(.15,.27,.15,stone,.35,.17,-.09,shop);
box(.105,.085,.045,acrylicBlack,.19,.24,.03,shop);const handle=new THREE.Mesh(new THREE.TorusGeometry(.027,.004,8,24,Math.PI),metal);handle.position.set(.19,.28,.03);shop.add(handle);box(.014,.013,.003,metal,.19,.245,.055,shop);
for(let i=0;i<3;i++)box(.105,.012,.09,i%2?cream:acrylicRed,.35,.315+i*.013,-.09,shop);
text('WINDOW / EDITION 01',.64,.055,0,.59,-.202,'#17212f',shop);
registerPart(shop,[0,.42,.04]);return shop;}
worlds[2].children.filter(o=>o.isMesh&&o.position.y>.62&&o.position.y<1.3).forEach(o=>{worlds[2].remove(o);o.geometry?.dispose?.();});
creativeWindow(worlds[2]);creativeWindow(bays[2],.49,0,.607,-.19);
// Keep identity accessories wording consistent with the supplied symbol.
$$('[data-accessory="a"]').forEach(b=>b.textContent='↻ Original rotating logo');

// Performance pass: merge static miniature sub-meshes by material to reduce draw calls.
let mergedProductMeshes=0;
productGroups.forEach(group=>{group.updateMatrixWorld(true);const bins=new Map();group.children.filter(o=>o.isMesh&&!Array.isArray(o.material)&&!o.material.transparent).forEach(mesh=>{const key=mesh.material.uuid;if(!bins.has(key))bins.set(key,[]);bins.get(key).push(mesh);});bins.forEach(meshes=>{if(meshes.length<2)return;try{const geometries=meshes.map(mesh=>{mesh.updateMatrix();return mesh.geometry.clone().applyMatrix4(mesh.matrix);});const merged=mergeGeometries(geometries,false);geometries.forEach(geo=>geo.dispose());if(!merged)return;const combined=new THREE.Mesh(merged,meshes[0].material);combined.castShadow=false;combined.receiveShadow=false;group.add(combined);meshes.forEach(mesh=>group.remove(mesh));mergedProductMeshes+=meshes.length-1;}catch(error){console.warn('Miniature batching skipped',error.message);}});});
// Responsive dock replaces overlapping independent fixed panels.
const rightDock=document.createElement('div');rightDock.className='right-dock';$('#studio').appendChild(rightDock);rightDock.append($('#studio aside'),$('.drawer-controls'));
const qualityControl=document.createElement('label');qualityControl.className='quality-control';qualityControl.innerHTML='<span>Graphics</span><select id="graphicsQuality" aria-label="Graphics quality"><option value="auto">Auto · balanced</option><option value="eco">Smooth · low power</option><option value="high">Detail · higher GPU</option></select>';
$('.environment-toggle').appendChild(qualityControl);
let qualityMode='auto';function setGraphics(mode){qualityMode=mode;const low=mode==='eco';const high=mode==='high';targetFPS=low?24:high?60:isCompactDevice?30:45;const dpr=low?1.25:high?Math.min(devicePixelRatio||1,3.0):Math.min(devicePixelRatio||1,isCompactDevice?2.0:2.25);renderer.setPixelRatio(dpr);isolateRenderer.setPixelRatio(dpr);renderer.shadowMap.enabled=high&&!isCompactDevice;renderer.shadowMap.needsUpdate=true;resize();renderer.domElement.style.filter='';notify(low?'Smooth mode · reduced GPU load':high?'Detail mode · higher GPU load':'Balanced rendering enabled');}
$('#graphicsQuality').onchange=e=>setGraphics(e.target.value);
// Pause expensive 3D work when only a document/tab/catalogue is visible.
function syncRenderPause(){appPaused=!$('#studio').classList.contains('active')||!!document.querySelector('dialog[open]');if(!appPaused){prev=performance.now();backgroundStamp=0;}}
new MutationObserver(syncRenderPause).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
$$('nav button').forEach(button=>button.addEventListener('click',syncRenderPause));$$('dialog').forEach(dialog=>dialog.addEventListener('close',syncRenderPause));
// Lazy catalogue search updates avoid redundant full-list rebuilds while typing.
let serviceSearchTimer;$('#search').oninput=()=>{clearTimeout(serviceSearchTimer);serviceSearchTimer=setTimeout(cards,120);};
let tabletSearchTimer;$('#tabletSearch').oninput=()=>{clearTimeout(tabletSearchTimer);tabletSearchTimer=setTimeout(renderTablet,100);};
renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();appPaused=true;notify('Graphics paused. Please reload to restore the 3D view.');});
// Expose diagnostics for reproducible QA; not visible in the public interface.
window.artvisionDiagnostics=()=>({quality:qualityMode,targetFPS,dpr:renderer.getPixelRatio(),drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,mergedProductMeshes,drawerCount:drawers.length+mainDocumentDrawers.length,isolated:!!isolationRoot,paused:appPaused,viewport:[innerWidth,innerHeight]});

// Preserve full detail at close range; distant, sub-pixel miniature parts use lightweight proxies.
const productLOD=[];const lodWorldPosition=new THREE.Vector3();let lodTick=0;
productGroups.forEach(group=>{const full=new THREE.Group();const originals=[...group.children];originals.forEach(o=>full.add(o));group.add(full);const bounds=new THREE.Box3().setFromObject(full);const size=bounds.getSize(new THREE.Vector3());const localSize=new THREE.Vector3(size.x/group.scale.x,size.y/group.scale.y,size.z/group.scale.z);const proxy=new THREE.Group();const material=originals.find(o=>o.material?.map)?.material||cream;const base=box(Math.min(.23,localSize.x),Math.max(.01,localSize.y*.25),Math.min(.15,localSize.z),metal,0,.015,0,proxy);const front=box(Math.min(.2,localSize.x),Math.max(.04,localSize.y*.8),.015,material,0,localSize.y*.5,0,proxy);group.add(proxy);productLOD.push({group,full,proxy});});
function updateProductLOD(){if(typeof productLOD==='undefined')return;if(++lodTick%4)return;productLOD.forEach(({group,full,proxy})=>{group.getWorldPosition(lodWorldPosition);const distance=camera.position.distanceTo(lodWorldPosition);let underSelected=false,p=group;while(p){if(p===isolationRoot){underSelected=true;break;}p=p.parent;}const detail=qualityMode==='high'||underSelected||exploded||distance<4;full.visible=detail;proxy.visible=!detail;});}
// One scrollable mobile tools sheet instead of four overlapping fixed panels.
const toolsSheet=document.createElement('div');toolsSheet.className='mobile-tools-sheet';toolsSheet.setAttribute('aria-label','Showroom tools');$('.workspace').appendChild(toolsSheet);
const toolNodes=[$('.view-controls'),$('.environment-toggle'),$('.accessory-controls'),$('.drawer-controls')];const toolHomes=toolNodes.map(node=>({node,parent:node.parentNode,next:node.nextSibling}));
function positionTools(){const compact=innerWidth<=700||(innerHeight<=540&&matchMedia('(pointer:coarse)').matches);if(compact){toolNodes.forEach(n=>toolsSheet.appendChild(n));}else{toolHomes.forEach(({node,parent,next})=>{if(next&&next.parentNode===parent)parent.insertBefore(node,next);else parent.appendChild(node);});}}
window.addEventListener('resize',positionTools);positionTools();

// Restored source-of-truth information and the original five physical sample assemblies.
const originalModelsReady=Promise.all('ABCDE'.split('').map(async(letter,i)=>{try{const group=await new THREE.ObjectLoader().loadAsync('original-models/'+letter+'.json');group.name='Original '+data[i].name+' sample assembly';group.position.set(0,.607,0);group.scale.set(1.35,.83,1.15);group.traverse(mesh=>{if(mesh.isMesh){mesh.castShadow=false;mesh.receiveShadow=false;}});const replacement=bays[i].children.find(o=>o.isGroup&&Math.abs(o.position.y-.61)<.00001);if(replacement)bays[i].remove(replacement);bays[i].add(group);registerPart(group,[0,.19,0]);if(isolationRoot===model){clearCounterIsolation();setCounterIsolation(model);}return true;}catch(error){console.warn('Original sample load failed:',letter,error.message);return false;}}));
// Keep the exact original catalogue UI, including full services, item lists, products,
// specifications, sectors, process, contact and its original embedded photos.
const originalScreenFrame=document.createElement('iframe');originalScreenFrame.id='originalScreenFrame';originalScreenFrame.title='Original ArtViSiON service and product catalogue';originalScreenFrame.loading='lazy';originalScreenFrame.dataset.src='original-screen.html?tab=ui';
const originalCataloguePane=document.createElement('div');originalCataloguePane.className='original-catalogue-pane';originalCataloguePane.appendChild(originalScreenFrame);$('#services').appendChild(originalCataloguePane);
function loadOriginalScreen(){if(!originalScreenFrame.getAttribute('src'))originalScreenFrame.src=originalScreenFrame.dataset.src;}
$$('nav button').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.tab==='services')loadOriginalScreen();}));$('#explore').addEventListener('click',loadOriginalScreen);
// Tablet gains direct access to the unchanged original screen catalogue.
const originalTabletButton=document.createElement('button');originalTabletButton.className='original-tablet-button';originalTabletButton.textContent='Open original full catalogue ↗';originalTabletButton.onclick=()=>{tabletDialog.close();tab('services');loadOriginalScreen();};$('.tablet-welcome').appendChild(originalTabletButton);
// Original-style compact app header and bottom A–E bay navigation.
const originalBaybar=document.createElement('div');originalBaybar.className='original-baybar';$('#studio').appendChild(originalBaybar);originalBaybar.appendChild($('#divisions'));
const headerMeta=document.createElement('span');headerMeta.className='original-header-meta';headerMeta.textContent='ArtViSiON · Production Design';$('header').appendChild(headerMeta);
// Add original Side / Back camera presets alongside Front / 3/4 / Plan.
const sideView=document.createElement('button');sideView.textContent='Side';sideView.title='Right-side elevation';sideView.onclick=()=>{resetFocus();angle=Math.PI/2;elev=.12;radius=environment.visible?11:7;auto=false;};
const backView=document.createElement('button');backView.textContent='Back';backView.title='Staff-side view';backView.onclick=()=>{resetFocus();angle=Math.PI;elev=.14;radius=environment.visible?11:7;auto=false;};$('.view-controls').insertBefore(sideView,$('#rotate'));$('.view-controls').insertBefore(backView,$('#rotate'));
$$('[data-view="perspective"]').forEach(b=>b.textContent='3/4');
window.artvisionOriginalAudit=async()=>({services:originalCatalogue.divisions.reduce((n,d)=>n+d.services.length,0),serviceItems:originalCatalogue.divisions.reduce((n,d)=>n+d.services.reduce((c,s)=>c+s.items.length,0),0),products:originalCatalogue.products.length,originalModels:await originalModelsReady,logo:'White eye regions preserved; division-header logos removed'});

// Outdoor plaza: one lightweight sky shader, instanced landscaping and time-of-day presets.
const outdoor=new THREE.Group();outdoor.name='Outdoor plaza environment';scene.add(outdoor);
const skyUniforms={topColor:{value:new THREE.Color('#77b9ef')},horizonColor:{value:new THREE.Color('#dcebf3')}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(45,24,12),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:skyUniforms,vertexShader:'varying vec3 vWorld; void main(){vWorld=(modelMatrix*vec4(position,1.0)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:'varying vec3 vWorld; uniform vec3 topColor; uniform vec3 horizonColor; void main(){float h=smoothstep(-0.06,0.65,normalize(vWorld).y);gl_FragColor=vec4(mix(horizonColor,topColor,h),1.0); #include <tonemapping_fragment> \n #include <colorspace_fragment> }'}));
// Shader preprocessor directives require a separate line.
sky.material.fragmentShader=sky.material.fragmentShader.replace('; #include',';\n #include');sky.renderOrder=-10;sky.frustumCulled=false;outdoor.add(sky);
scene.fog.near=13;scene.fog.far=39;
const plazaMaterial=new THREE.MeshStandardMaterial({color:0xd8d1bd,roughness:.95});
const plaza=new THREE.Mesh(new THREE.CircleGeometry(7.1,80),plazaMaterial);plaza.rotation.x=-Math.PI/2;plaza.position.set(0,-.065,-.5);outdoor.add(plaza);
/* Clean minimal plaza — legacy tile lines, trees, lamp posts & sun sphere removed (replaced by GLSL sky, PBR limestone pavers & slim 3000K bollards). */
const moonDisk=new THREE.Mesh(new THREE.SphereGeometry(.45,16,12),new THREE.MeshBasicMaterial({color:0xe5efff}));moonDisk.position.set(13,15,-23);outdoor.add(moonDisk);
const starPoints=[];for(let i=0;i<150;i++){const a=i*2.399963,r=24+((i*17)%10),h=5+(i%21);starPoints.push(Math.cos(a)*r,h,Math.sin(a)*r);}const stars=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(starPoints,3)),new THREE.PointsMaterial({color:0xe7eeff,size:.065,transparent:true,opacity:0,depthWrite:false}));outdoor.add(stars);
const presets={day:{sky:'#4376b2',horizon:'#b8cfe0',fog:'#b8cfe0',ground:'#545a55',plaza:'#b8b2a5',sun:'#fff2de',sunPower:1.52,ambient:0.68,fill:0.34,exposure:0.78,led:.25,night:0},sunset:{sky:'#675a91',horizon:'#f6b47f',fog:'#cba69a',ground:'#6c7766',plaza:'#c7b6a3',sun:'#ffb67b',sunPower:2.5,ambient:1.45,fill:.85,exposure:1.15,led:1.4,night:.35},night:{sky:'#071125',horizon:'#253954',fog:'#17273d',ground:'#1e3029',plaza:'#4e5a67',sun:'#b9d8ff',sunPower:.65,ambient:.85,fill:.65,exposure:1.2,led:3.1,night:1}};
let outdoorMode='day',outdoorTarget=presets.day;
const outdoorHemi=scene.children.find(o=>o.isHemisphereLight);const ledMaterials=new Set([glow,rimNeonMat]);
originalModelsReady.then(()=>{bays.forEach(b=>b.traverse(o=>{if(!o.material)return;for(const m of Array.isArray(o.material)?o.material:[o.material])if(m.emissive&&m.emissiveIntensity>0&&m!==neonMat)ledMaterials.add(m);}));});
const lightingModes=document.createElement('div');lightingModes.className='lighting-modes';lightingModes.setAttribute('aria-label','Outdoor lighting');lightingModes.innerHTML='<span>Outdoor</span><button data-outdoor="day" class="selected" aria-pressed="true">☀ Day</button><button data-outdoor="sunset" aria-pressed="false">◒ Sunset</button><button data-outdoor="night" aria-pressed="false">☾ Night</button>';$('.environment-toggle').appendChild(lightingModes);
function setOutdoorMode(mode){if(!presets[mode])return;outdoorMode=mode;outdoorTarget=presets[mode];if(window.__onAvOutdoorMode)window.__onAvOutdoorMode(mode);$$('[data-outdoor]').forEach(b=>{b.classList.toggle('selected',b.dataset.outdoor===mode);b.setAttribute('aria-pressed',String(b.dataset.outdoor===mode));});backgroundStamp=0;notify(mode==='night'?'Night · display LEDs and plaza lamps on':mode==='sunset'?'Sunset · warm outdoor lighting':'Day · natural outdoor light');}
$$('[data-outdoor]').forEach(b=>b.onclick=()=>setOutdoorMode(b.dataset.outdoor));
let nightAmount=0,lastOutdoorUpdate=performance.now();
function updateOutdoorLighting(dt){if(window.__updateNaturalSky)window.__updateNaturalSky(dt);}
window.artvisionOutdoorState=()=>({mode:outdoorMode,nightAmount});
window.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||document.querySelector('dialog[open]')||!$('#studio').classList.contains('active'))return;if(e.key.toLowerCase()==='n')setOutdoorMode(outdoorMode==='night'?'day':'night');});


// ============================================================================
// ArtViSiON v4 — Professional Architectural Plaza, Natural 24h Solar Cycle,
// Clear Acrylic Center Neon Double-Sided Owl Mascot & Live Material Grab Display
// ============================================================================
(function initArtVisionV4(){
  const maxAniso = renderer.capabilities?.getMaxAnisotropy?.() || 8;
  let cgiMaps = null;
  try { cgiMaps = createCGIMaterialMaps(THREE, maxAniso); } catch (e) { console.warn(e); }

  // Photographic ACES Filmic tone mapping (balanced, zero highlight blow-out!)
  try {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.80;
    if (typeof isolateRenderer !== 'undefined') {
      isolateRenderer.toneMapping = THREE.ACESFilmicToneMapping;
      isolateRenderer.toneMappingExposure = 0.82;
    }
  } catch {}

  // Cached natural outdoor PMREM reflections per atmospheric phase
  const envCache = {};
  let activeEnvKey = '';
  function applyStudioEnv(modeKey) {
    if (activeEnvKey === modeKey && envCache[modeKey]) return;
    try {
      if (!envCache[modeKey]) envCache[modeKey] = buildStudioCGIEenv(THREE, renderer, modeKey);
      if (envCache[modeKey]) {
        scene.environment = envCache[modeKey];
        activeEnvKey = modeKey;
      }
    } catch {}
  }

  // --- Procedural Architectural Plaza & Courtyard Textures ---
  function makeTravertineTextures() {
    const sz = 1024;
    const cA = document.createElement('canvas'); cA.width = cA.height = sz;
    const xA = cA.getContext('2d');
    const cB = document.createElement('canvas'); cB.width = cB.height = sz;
    const xB = cB.getContext('2d');

    // Silky honed architectural warm-greige limestone base
    xA.fillStyle = '#c8c2b7'; xA.fillRect(0, 0, sz, sz);
    xB.fillStyle = '#868686'; xB.fillRect(0, 0, sz, sz);

    let s = 48271;
    const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

    // Large-format 4x4 honed museum limestone slabs with subtle organic warmth
    const cols = 4, rows = 4, tw = sz / cols, th = sz / rows;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (tw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const px = c * tw + off, py = r * th;
        const delta = Math.round((rnd() - 0.5) * 9);
        const R = 198 + delta, G = 193 + delta, B = 184 + delta;
        xA.fillStyle = `rgb(${R},${G},${B})`;
        xA.fillRect(px + 1, py + 1, tw - 2, th - 2);

        // Soft wispy mineral veining (Calacatta / Jura honed limestone)
        for (let v = 0; v < 12; v++) {
          const vy = py + 6 + rnd() * (th - 12);
          xA.fillStyle = rnd() > 0.5 ? `rgba(255,252,246,${0.03 + rnd() * 0.04})` : `rgba(128,122,114,${0.025 + rnd() * 0.035})`;
          xA.fillRect(px + 2, vy, tw - 4, 1.5 + rnd() * 4.5);
        }
        const bv = 132 + Math.round((rnd() - 0.5) * 6);
        xB.fillStyle = `rgb(${bv},${bv},${bv})`;
        xB.fillRect(px + 2, py + 2, tw - 4, th - 4);
        // Ultra-clean hairline architectural grout joints
        xA.strokeStyle = 'rgba(116,111,103,0.34)';
        xA.lineWidth = 1.8;
        xA.strokeRect(px + 0.5, py + 0.5, tw - 1, th - 1);
        xB.strokeStyle = '#5c5c5c';
        xB.lineWidth = 2.2;
        xB.strokeRect(px + 0.5, py + 0.5, tw - 1, th - 1);
      }
    }
    for (let i = 0; i < 2400; i++) {
      const x = rnd() * sz, y = rnd() * sz;
      xA.fillStyle = rnd() > 0.5 ? 'rgba(120,115,108,0.035)' : 'rgba(248,245,240,0.04)';
      xA.fillRect(x, y, 2, 1.5);
    }

    const map = new THREE.CanvasTexture(cA);
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(5.5, 5.5);
    map.anisotropy = Math.min(8, maxAniso);

    const bump = new THREE.CanvasTexture(cB);
    bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
    bump.repeat.set(5.5, 5.5);
    bump.anisotropy = Math.min(8, maxAniso);
    return { map, bump };
  }

  function makeCourtyardGroundTex() {
    const sz = 512;
    const c = document.createElement('canvas'); c.width = c.height = sz;
    const x = c.getContext('2d');
    x.fillStyle = '#6c6a66'; x.fillRect(0, 0, sz, sz);
    let s = 918273;
    const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    for (let i = 0; i < 6000; i++) {
      const v = 96 + Math.round(rnd() * 20);
      x.fillStyle = `rgba(${v},${v - 1},${v - 3},0.11)`;
      x.fillRect(rnd() * sz, rnd() * sz, 3 + rnd() * 5, 3 + rnd() * 5);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(22, 22);
    t.anisotropy = Math.min(4, maxAniso);
    return t;
  }

  function makeRadialDecalTex(r, g, b, innerA = 0.55) {
    const sz = 256;
    const c = document.createElement('canvas'); c.width = c.height = sz;
    const x = c.getContext('2d');
    const gr = x.createRadialGradient(sz/2, sz/2, sz*0.08, sz/2, sz/2, sz*0.49);
    gr.addColorStop(0, `rgba(${r},${g},${b},${innerA})`);
    gr.addColorStop(0.52, `rgba(${r},${g},${b},${innerA * 0.42})`);
    gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
    x.fillStyle = gr; x.fillRect(0, 0, sz, sz);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  // --- Upgrade ALL Counter & Island Materials to Cohesive Luxury CGI PBR Finishing ---
  if (cgiMaps) {
    // Silky fine-brushed architectural Silver ACP
    metal.color.set('#d0d6de');
    metal.map = cgiMaps.silverAlbedo;
    metal.roughnessMap = cgiMaps.silverRough;
    metal.bumpMap = cgiMaps.silverBump;
    metal.bumpScale = 0.0022;
    metal.metalness = 0.85;
    metal.roughness = 0.30;
    metal.envMapIntensity = 0.86;
    metal.needsUpdate = true;

    // Velvety satin powder-coated architectural anthracite steel
    dark.color.set('#1f242d');
    dark.bumpMap = cgiMaps.acrylicMicroBump;
    dark.bumpScale = 0.0008;
    dark.metalness = 0.38;
    dark.roughness = 0.34;
    dark.envMapIntensity = 0.78;
    dark.needsUpdate = true;

    // Warm honed Italian Calacatta quartz countertop & platform
    stone.color.set('#e8e5de');
    stone.map = cgiMaps.stoneAlbedo;
    stone.roughness = 0.32;
    stone.metalness = 0.02;
    stone.envMapIntensity = 0.52;
    stone.needsUpdate = true;

    // Cohesive 3000K Warm White LED strips on Counter halo & plinth (matches Owl Mascot!)
    if (typeof glow !== 'undefined' && glow) {
      glow.color.set('#fff7ea');
      glow.emissive.set('#ffd9a0');
      glow.needsUpdate = true;
    }

    // Harmonize secondary division island materials (refined muted architectural gallery palette)
    if (typeof cream !== 'undefined' && cream) { cream.color.set('#ece9e2'); cream.roughness = 0.52; cream.needsUpdate = true; }
    if (typeof forest !== 'undefined' && forest) { forest.color.set('#4f5c69'); forest.roughness = 0.44; forest.metalness = 0.14; forest.needsUpdate = true; }
    if (typeof navy !== 'undefined' && navy) { navy.color.set('#222a35'); navy.roughness = 0.40; navy.metalness = 0.18; navy.needsUpdate = true; }
    if (typeof terracotta !== 'undefined' && terracotta) { terracotta.color.set('#a81422'); terracotta.roughness = 0.30; terracotta.metalness = 0.08; terracotta.needsUpdate = true; }

    // Piano optical Cast Black PMMA drawer fascia
    if (typeof acrylicBlack !== 'undefined' && acrylicBlack) {
      acrylicBlack.color.set('#090c12');
      acrylicBlack.bumpMap = cgiMaps.acrylicMicroBump;
      acrylicBlack.bumpScale = 0.0007;
      acrylicBlack.roughness = 0.042;
      acrylicBlack.metalness = 0.09;
      acrylicBlack.clearcoat = 1.0;
      acrylicBlack.clearcoatRoughness = 0.016;
      acrylicBlack.envMapIntensity = 1.04;
      acrylicBlack.needsUpdate = true;
    }

    // Refined deep lacquered ArtViSiON cherry-crimson cast acrylic (subtle gallery sheen, zero harsh glare)
    if (typeof acrylicRed !== 'undefined' && acrylicRed) {
      acrylicRed.map = null;
      acrylicRed.color.set('#a60d1e');
      acrylicRed.emissive = new THREE.Color('#c81426');
      acrylicRed.emissiveIntensity = 0.10;
      acrylicRed.bumpMap = cgiMaps.acrylicMicroBump;
      acrylicRed.bumpScale = 0.0007;
      acrylicRed.roughness = 0.055;
      acrylicRed.metalness = 0.05;
      acrylicRed.clearcoat = 1.0;
      acrylicRed.clearcoatRoughness = 0.018;
      acrylicRed.envMapIntensity = 0.96;
      acrylicRed.needsUpdate = true;
    }

    if (typeof accent !== 'undefined' && accent) {
      accent.color.set('#ad1120');
      accent.emissive = new THREE.Color('#7a0c16');
      accent.emissiveIntensity = 0.06;
      accent.roughness = 0.22;
      accent.metalness = 0.08;
      accent.needsUpdate = true;
    }
  }

  // --- Upgrade Outdoor Environment to Luxury Architectural Exhibition Plaza ---
  const travTex = makeTravertineTextures();
  const groundTex = makeCourtyardGroundTex();
  const aoShadowTex = makeRadialDecalTex(10, 14, 22, 0.52);
  const warmPoolTex = makeRadialDecalTex(255, 200, 130, 0.52);

  // Replace flat plaza & harsh wireframe grid lines with honed travertine pavers
    if (typeof plazaMaterial !== 'undefined' && typeof plaza !== 'undefined') {
    plazaMaterial.map = travTex.map;
    plazaMaterial.bumpMap = travTex.bump;
    plazaMaterial.bumpScale = 0.0055;
    plazaMaterial.color.set('#cbc5ba');
    plazaMaterial.roughness = 0.78;
    plazaMaterial.metalness = 0.03;
    plazaMaterial.envMapIntensity = 0.38;
    plazaMaterial.needsUpdate = true;
    plaza.receiveShadow = true;
  }
  if (typeof floor !== 'undefined' && floor.material) {
    floor.material.map = groundTex;
    floor.material.color.set('#747873');
    floor.material.roughness = 0.94;
    floor.material.metalness = 0.02;
    floor.material.envMapIntensity = 0.25;
    floor.material.needsUpdate = true;
    floor.receiveShadow = true;
  }

  const archGroup = new THREE.Group();
  archGroup.name = 'Professional_Architectural_Plaza';
  outdoor.add(archGroup);

  const curbMat = new THREE.MeshStandardMaterial({ color: 0x3b4048, roughness: 0.62, metalness: 0.18, envMapIntensity: 0.45 });
  const graniteMat = new THREE.MeshStandardMaterial({ color: 0x262b33, roughness: 0.46, metalness: 0.30, envMapIntensity: 0.55 });
  const louverMat = new THREE.MeshStandardMaterial({ color: 0x767c85, roughness: 0.44, metalness: 0.62, envMapIntensity: 0.68 });
  const warmStripMat = new THREE.MeshStandardMaterial({ color: 0xffe8c2, emissive: 0xffbf70, emissiveIntensity: 0.18, roughness: 0.25 });

  // Stepped architectural terrace border + concealed warm LED edge strip around plaza (center z = -0.5)
  const terraceStep1 = new THREE.Mesh(new THREE.RingGeometry(7.05, 7.36, 96), curbMat);
  terraceStep1.rotation.x = -Math.PI / 2; terraceStep1.position.set(0, -0.062, -0.5); terraceStep1.receiveShadow = true;
  archGroup.add(terraceStep1);

  const terraceRim = new THREE.Mesh(new THREE.TorusGeometry(7.08, 0.018, 10, 128), warmStripMat);
  terraceRim.rotation.x = Math.PI / 2; terraceRim.position.set(0, -0.056, -0.5);
  archGroup.add(terraceRim);

  const outerWalk = new THREE.Mesh(new THREE.RingGeometry(7.36, 8.25, 96), graniteMat);
  outerWalk.rotation.x = -Math.PI / 2; outerWalk.position.set(0, -0.067, -0.5); outerWalk.receiveShadow = true;
  archGroup.add(outerWalk);

  // Inner subtle bronze inlay circle framing the counter + owl turntable
  const innerInlay = new THREE.Mesh(new THREE.RingGeometry(4.18, 4.225, 96), louverMat);
  innerInlay.rotation.x = -Math.PI / 2; innerInlay.position.set(0, -0.061, -0.35);
  archGroup.add(innerInlay);

  // Curved Minimalist Architectural Louver Pavilion at distant rear crescent (R = 9.4 m)
  const pavRadius = 9.4, pavCZ = -0.6;
  const finCount = 33, arcHalf = 0.94; // ±58.5° graceful exhibition backdrop
  const finGeo = new THREE.BoxGeometry(0.085, 3.15, 0.24);
  const finInst = new THREE.InstancedMesh(finGeo, louverMat, finCount);
  finInst.castShadow = !isCompactDevice; finInst.receiveShadow = true;
  const mTmp = new THREE.Object3D();
  for (let i = 0; i < finCount; i++) {
    const u = (i / (finCount - 1)) * 2 - 1;
    const a = Math.PI + u * arcHalf; // centered behind counter at -Z
    const fx = Math.sin(a) * pavRadius;
    const fz = pavCZ + Math.cos(a) * pavRadius;
    mTmp.position.set(fx, 1.62, fz);
    mTmp.rotation.set(0, a + 0.16 * u, 0);
    mTmp.scale.set(1, 1, 1);
    mTmp.updateMatrix();
    finInst.setMatrixAt(i, mTmp.matrix);
  }
  finInst.instanceMatrix.needsUpdate = true;
  archGroup.add(finInst);

  // Pavilion curved low plinth wall + sleek floating cornice canopy + warm grazing uplight
  const segArc = 48;
  const plinthCurvePts = [], canopyCurvePts = [], ledCurvePts = [];
  for (let i = 0; i <= segArc; i++) {
    const u = (i / segArc) * 2 - 1;
    const a = Math.PI + u * (arcHalf + 0.03);
    plinthCurvePts.push(new THREE.Vector3(Math.sin(a) * pavRadius, 0.12, pavCZ + Math.cos(a) * pavRadius));
    canopyCurvePts.push(new THREE.Vector3(Math.sin(a) * (pavRadius - 0.08), 3.24, pavCZ + Math.cos(a) * (pavRadius - 0.08)));
    ledCurvePts.push(new THREE.Vector3(Math.sin(a) * (pavRadius - 0.22), 0.29, pavCZ + Math.cos(a) * (pavRadius - 0.22)));
  }
  const pavPlinth = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(plinthCurvePts), 64, 0.22, 6, false), graniteMat);
  pavPlinth.scale.y = 0.85; pavPlinth.receiveShadow = true;
  archGroup.add(pavPlinth);

  const pavCanopy = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(canopyCurvePts), 64, 0.20, 6, false), graniteMat);
  pavCanopy.scale.y = 0.42;
  archGroup.add(pavCanopy);

  const pavUplight = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ledCurvePts), 64, 0.018, 8, false), warmStripMat);
  archGroup.add(pavUplight);

  // Subtle architectural signage band on rear pavilion canopy
  const signCanvas = document.createElement('canvas'); signCanvas.width = 2048; signCanvas.height = 256;
  const sx = signCanvas.getContext('2d');
  sx.fillStyle = '#151a23'; sx.fillRect(0, 0, 2048, 256);
  sx.fillStyle = '#e2c578'; sx.fillRect(540, 232, 968, 7);
  sx.fillStyle = '#f8fafc'; sx.font = '800 92px -apple-system,BlinkMacSystemFont,"Inter","Segoe UI",sans-serif'; sx.textAlign = 'center'; sx.textBaseline = 'middle';
  sx.fillText('ARTVISION  ·  INFINITY ATELIER', 1024, 126);
  const signTex = new THREE.CanvasTexture(signCanvas); signTex.colorSpace = THREE.SRGBColorSpace; signTex.anisotropy = _maxAniso;
  const pavSign = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 0.46), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.4, metalness: 0.25 }));
  pavSign.position.set(0, 3.30, pavCZ - pavRadius + 0.42);
  archGroup.add(pavSign);

  // 8 Sleek Perimeter Architectural Bollard Lights with warm night ground pools
  const bollardCount = 6;
  const bBody = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.042, 0.046, 0.56, 16), graniteMat, bollardCount);
  const bLens = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.043, 0.043, 0.09, 16), warmStripMat, bollardCount);
  const bCap = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.048, 0.048, 0.025, 16), graniteMat, bollardCount);
  const poolMat = new THREE.MeshBasicMaterial({ map: warmPoolTex, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false });
  const bollardPools = [];
  for (let i = 0; i < bollardCount; i++) {
    const a = (i / bollardCount) * Math.PI * 2 + Math.PI / 6;
    const bx = Math.sin(a) * 6.55, bz = -0.5 + Math.cos(a) * 6.55;
    mTmp.rotation.set(0, 0, 0); mTmp.scale.set(1, 1, 1);
    mTmp.position.set(bx, 0.21, bz); mTmp.updateMatrix(); bBody.setMatrixAt(i, mTmp.matrix);
    mTmp.position.set(bx, 0.43, bz); mTmp.updateMatrix(); bLens.setMatrixAt(i, mTmp.matrix);
    mTmp.position.set(bx, 0.49, bz); mTmp.updateMatrix(); bCap.setMatrixAt(i, mTmp.matrix);
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), poolMat);
    pool.rotation.x = -Math.PI / 2; pool.position.set(bx, -0.059, bz);
    archGroup.add(pool); bollardPools.push(pool);
  }
  bBody.castShadow = !isCompactDevice;
  archGroup.add(bBody, bLens, bCap);

  // Unnecessary plant tubs removed for clean, ultra-minimal architectural presentation.

  // Grounded Ambient Occlusion Contact Shadow Decals (gives V-Ray weight & realism!)
  const aoMat = new THREE.MeshBasicMaterial({ map: aoShadowTex, transparent: true, opacity: 0.65, depthWrite: false });
  const counterAO = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.2), aoMat);
  counterAO.rotation.x = -Math.PI / 2; counterAO.position.set(0, -0.019, 0); model.add(counterAO);
  const mascotAOMat = new THREE.MeshBasicMaterial({ map: aoShadowTex, transparent: true, opacity: 0.44, depthWrite: false });
  const mascotAO = new THREE.Mesh(new THREE.PlaneGeometry(1.92, 1.92), mascotAOMat);
  mascotAO.rotation.x = -Math.PI / 2; mascotAO.position.set(0, -0.062, 4.92); model.add(mascotAO);
  worlds.forEach(w => {
    const wAO = new THREE.Mesh(new THREE.PlaneGeometry(1.88, 1.88), aoMat);
    wAO.rotation.x = -Math.PI / 2; wAO.position.set(0, -0.058, 0); w.add(wAO);
  });

  // --- Upgraded Physically-Inspired Atmospheric Sky Dome (Clouds + Solar Mie + Stars) ---
  const atmoUniforms = {
    uZenith:     { value: new THREE.Color('#3f73b0') },
    uMidSky:     { value: new THREE.Color('#6b97c7') },
    uHorizon:    { value: new THREE.Color('#b8cfe0') },
    uGround:     { value: new THREE.Color('#4d5350') },
    uSunDir:     { value: new THREE.Vector3(0.3, 0.7, -0.6).normalize() },
    uSunColor:   { value: new THREE.Color('#fff4dc') },
    uCloudBase:  { value: new THREE.Color('#d2dae2') },
    uCloudLit:   { value: new THREE.Color('#f4f2ec') },
    uCloudAmt:   { value: 0.42 },
    uNight:      { value: 0.0 },
    uTime:       { value: 0.0 },
  };
  const atmoSkyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: atmoUniforms,
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uZenith, uMidSky, uHorizon, uGround, uSunDir, uSunColor, uCloudBase, uCloudLit;
      uniform float uCloudAmt, uNight, uTime;
      varying vec3 vDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.04 + vec2(1.7, 9.2); a *= 0.5; }
        return v;
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col;
        if (h >= 0.0) {
          float t1 = smoothstep(0.0, 0.28, h);
          float t2 = smoothstep(0.18, 0.88, h);
          col = mix(uHorizon, uMidSky, t1);
          col = mix(col, uZenith, t2);

          // Soft atmospheric Mie scattering & realistic sun halo
          float sunDot = max(dot(d, normalize(uSunDir)), 0.0);
          float mieWide = pow(sunDot, 5.0) * (0.28 * (1.0 - uNight * 0.85));
          float mieTight = pow(sunDot, 48.0) * (0.45 * (1.0 - uNight));
          float sunDisc = smoothstep(0.9986, 0.9995, sunDot) * (1.6 * (1.0 - uNight));
          col += uSunColor * (mieWide + mieTight + sunDisc);

          // Subtle warm horizon belt at dawn/sunset
          float lowBand = exp(-h * 9.0) * pow(sunDot, 2.0) * (1.0 - uNight * 0.8);
          col += uSunColor * lowBand * 0.24;

          // Drifting soft natural cirrus clouds
          if (h > 0.025) {
            vec2 uv = d.xz / (h + 0.16) * 0.95 + vec2(uTime * 0.0045, uTime * 0.0018);
            float cl = fbm(uv);
            float mask = smoothstep(0.50, 0.78, cl) * smoothstep(0.025, 0.20, h) * uCloudAmt;
            vec3 cCol = mix(uCloudBase, uCloudLit, 0.35 + 0.65 * pow(sunDot, 2.0));
            col = mix(col, cCol, mask * (0.62 - uNight * 0.42));
          }
        } else {
          col = mix(uHorizon, uGround, smoothstep(0.0, -0.22, h));
        }
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  if (typeof sky !== 'undefined') {
    sky.material.dispose?.();
    sky.material = atmoSkyMat;
  }
  scene.fog.near = 24;
  scene.fog.far = 68;

  // --- Continuous 24-Hour Natural Solar Keyframes (Balanced Realistic Exposure!) ---
  const SOLAR_KEYS = [
    { h: 0.0,  zen:'#070e1d', mid:'#0f1c34', hor:'#1c2b44', gnd:'#24292e', plz:'#4a5058', sun:'#9ebdf0', cBase:'#152035', cLit:'#263754', key:0.42, hemi:0.34, fill:0.22, exp:0.84, led:2.1, night:1.00, env:'night',  label:'Midnight' },
    { h: 5.2,  zen:'#111c36', mid:'#243154', hor:'#4c445c', gnd:'#2b3036', plz:'#5b5c62', sun:'#c4b8e8', cBase:'#2c3048', cLit:'#6c5b75', key:0.48, hemi:0.38, fill:0.24, exp:0.82, led:1.8, night:0.82, env:'night',  label:'Pre-Dawn' },
    { h: 6.5,  zen:'#2b5080', mid:'#5e7399', hor:'#d69d7e', gnd:'#5c5852', plz:'#a4998c', sun:'#ffbe8a', cBase:'#7f7a88', cLit:'#f2c29d', key:1.15, hemi:0.54, fill:0.28, exp:0.80, led:0.95,night:0.38, env:'dawn',   label:'Sunrise' },
    { h: 8.5,  zen:'#3a6ca6', mid:'#6993c0', hor:'#bfd1df', gnd:'#6b6965', plz:'#bab4a8', sun:'#ffe8cc', cBase:'#c2ccd6', cLit:'#f0ede6', key:1.42, hemi:0.64, fill:0.32, exp:0.78, led:0.28,night:0.06, env:'day',    label:'Morning' },
    { h: 12.5, zen:'#3566a0', mid:'#618ebc', hor:'#b6cad9', gnd:'#6e6c67', plz:'#bab5a9', sun:'#fff4e4', cBase:'#c0cad4', cLit:'#ecebe6', key:1.52, hemi:0.68, fill:0.33, exp:0.76, led:0.18,night:0.00, env:'day',    label:'Midday' },
    { h: 16.5, zen:'#3f6ea3', mid:'#7194b8', hor:'#d4c6b2', gnd:'#68645e', plz:'#b8afa0', sun:'#ffdfb8', cBase:'#b8bec4', cLit:'#f0e0ca', key:1.45, hemi:0.62, fill:0.30, exp:0.78, led:0.38,night:0.10, env:'day',    label:'Afternoon' },
    { h: 18.2, zen:'#303b66', mid:'#6d5d7e', hor:'#d98c64', gnd:'#434344', plz:'#9e8e80', sun:'#ffa66b', cBase:'#6a5c6c', cLit:'#f0aa7d', key:1.25, hemi:0.50, fill:0.26, exp:0.81, led:1.25,night:0.48, env:'sunset', label:'Sunset' },
    { h: 19.6, zen:'#121e3b', mid:'#253152', hor:'#4c4259', gnd:'#2a2f35', plz:'#5c5e66', sun:'#9fb8e8', cBase:'#282f46', cLit:'#5a526e', key:0.55, hemi:0.38, fill:0.24, exp:0.83, led:1.9, night:0.84, env:'night',  label:'Dusk' },
    { h: 21.5, zen:'#070e1d', mid:'#0f1c34', hor:'#1c2b44', gnd:'#24292e', plz:'#4a5058', sun:'#9ebdf0', cBase:'#152035', cLit:'#263754', key:0.42, hemi:0.34, fill:0.22, exp:0.84, led:2.1, night:1.00, env:'night',  label:'Night' },
    { h: 24.0, zen:'#070e1d', mid:'#0f1c34', hor:'#1c2b44', gnd:'#24292e', plz:'#4a5058', sun:'#9ebdf0', cBase:'#152035', cLit:'#263754', key:0.42, hemi:0.34, fill:0.22, exp:0.84, led:2.1, night:1.00, env:'night',  label:'Midnight' },
  ];
  const parsedKeys = SOLAR_KEYS.map(k => ({
    ...k,
    cZen: new THREE.Color(k.zen), cMid: new THREE.Color(k.mid), cHor: new THREE.Color(k.hor),
    cGnd: new THREE.Color(k.gnd), cPlz: new THREE.Color(k.plz), cSun: new THREE.Color(k.sun),
    cCB:  new THREE.Color(k.cBase), cCL: new THREE.Color(k.cLit),
  }));

  function getRealLocalHour() {
    const d = new Date();
    return d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600;
  }

  let skyTimeMode = 'live'; // 'live' (automatic local clock) | 'cycle' (smooth 24h auto shift) | 'manual'
  let currentHour = getRealLocalHour();
  let expMult = 1.0;
  let lastClockText = '';
  let lastUiDayFlag = null;

  const tmpC = new THREE.Color();
  const sDir = new THREE.Vector3();
  const clockTimeEl = $('#av-clock-time'), clockPhaseEl = $('#av-clock-phase'), clockBtn = $('#av-clock-btn');
  const hourSlider = $('#av-hour-slider'), valHourEl = $('#av-val-hour'), valPhaseEl = $('#av-val-phase');

  function fmtHour(h) {
    const mTot = Math.floor(((h % 24) + 24) % 24 * 60);
    const hh = String(Math.floor(mTot / 60)).padStart(2, '0');
    const mm = String(mTot % 60).padStart(2, '0');
    return `${hh}:${mm}`;
  }

  function sampleSolar(hour) {
    const h = ((hour % 24) + 24) % 24;
    let a = parsedKeys[0], b = parsedKeys[1];
    for (let i = 0; i < parsedKeys.length - 1; i++) {
      if (h >= parsedKeys[i].h && h <= parsedKeys[i + 1].h) { a = parsedKeys[i]; b = parsedKeys[i + 1]; break; }
    }
    const span = Math.max(0.001, b.h - a.h);
    const u = (h - a.h) / span;
    const t = u * u * (3 - 2 * u); // smoothstep
    return { a, b, t, h };
  }

  // Subtle balanced local lights
  const counterRedGlowLight = new THREE.PointLight(0xffdfa8, 0.35, 2.8, 2.0);
  counterRedGlowLight.position.set(0, 0.42, 0.72);
  model.add(counterRedGlowLight);

  const mascotAccentLight = new THREE.PointLight(0xfff0dc, 0.55, 3.8, 1.8);
  mascotAccentLight.position.set(0.85, 1.95, 2.55);
  model.add(mascotAccentLight);

  // Override updateOutdoorLighting with smooth continuous real-time 24h natural engine!
  window.__updateNaturalSky = (dt) => {
    const safeDt = Math.min(0.05, Math.max(0.001, dt || 0.016));
    atmoUniforms.uTime.value += safeDt;

    if (skyTimeMode === 'live') {
      currentHour = getRealLocalHour();
    } else if (skyTimeMode === 'cycle') {
      currentHour = (currentHour + safeDt * 0.42) % 24; // ~57s smooth natural 24h day-night loop!
    }

    const { a, b, t, h } = sampleSolar(currentHour);
    const lerpN = (x, y) => x + (y - x) * t;
    const sm = 1 - Math.exp(-safeDt * 4.5);

    atmoUniforms.uZenith.value.lerp(tmpC.copy(a.cZen).lerp(b.cZen, t), sm);
    atmoUniforms.uMidSky.value.lerp(tmpC.copy(a.cMid).lerp(b.cMid, t), sm);
    atmoUniforms.uHorizon.value.lerp(tmpC.copy(a.cHor).lerp(b.cHor, t), sm);
    atmoUniforms.uGround.value.lerp(tmpC.copy(a.cGnd).lerp(b.cGnd, t), sm);
    atmoUniforms.uSunColor.value.lerp(tmpC.copy(a.cSun).lerp(b.cSun, t), sm);
    atmoUniforms.uCloudBase.value.lerp(tmpC.copy(a.cCB).lerp(b.cCB, t), sm);
    atmoUniforms.uCloudLit.value.lerp(tmpC.copy(a.cCL).lerp(b.cCL, t), sm);

    scene.background.copy(atmoUniforms.uHorizon.value);
    scene.fog.color.copy(atmoUniforms.uHorizon.value);
    floor.material.color.lerp(tmpC.copy(a.cGnd).lerp(b.cGnd, t), sm);
    plazaMaterial.color.lerp(tmpC.copy(a.cPlz).lerp(b.cPlz, t), sm);

    const tgtNight = lerpN(a.night, b.night);
    nightAmount += (tgtNight - nightAmount) * sm;
    atmoUniforms.uNight.value = nightAmount;

    // Realistic astronomical solar/lunar arc across East (+X) -> South/Front-High -> West (-X)
    const dayPhase = (h - 6.0) / 12.0; // 0 = 06:00 sunrise, 0.5 = 12:00 zenith, 1.0 = 18:00 sunset
    const sunElev = Math.sin(dayPhase * Math.PI) * 1.08;
    const sunAz = (0.5 - dayPhase) * 2.15;
    if (sunElev > -0.08) {
      const ce = Math.cos(Math.max(0.08, sunElev));
      sDir.set(Math.sin(sunAz) * ce, Math.max(0.08, Math.sin(Math.max(0.08, sunElev))), Math.cos(sunAz) * ce * 0.72 + 0.25).normalize();
      atmoUniforms.uSunDir.value.copy(sDir);
      key.position.copy(sDir).multiplyScalar(15);
    } else {
      // Smooth cool moonlight key at night
      const moonA = ((h + 12) % 24 - 6) / 12;
      const mAz = (0.5 - moonA) * 1.6;
      key.position.set(Math.sin(mAz) * 10, 12, Math.cos(mAz) * 8);
      atmoUniforms.uSunDir.value.set(0.3, -0.3, -0.9).normalize();
    }

    if (typeof moonDisk !== 'undefined') {
      moonDisk.visible = nightAmount > 0.45;
      moonDisk.position.set(11, 14 + Math.sin(h * 0.2) * 2, -24);
    }
    if (typeof stars !== 'undefined') {
      stars.material.opacity = Math.max(0, (nightAmount - 0.35) * 1.45);
    }

    key.color.lerp(tmpC.copy(a.cSun).lerp(b.cSun, t), sm);
    key.intensity += (lerpN(a.key, b.key) - key.intensity) * sm;
    outdoorHemi.intensity += (lerpN(a.hemi, b.hemi) - outdoorHemi.intensity) * sm;
    outdoorHemi.color.lerp(atmoUniforms.uMidSky.value, sm * 0.6);
    outdoorHemi.groundColor.lerp(floor.material.color, sm);
    fill.intensity += (lerpN(a.fill, b.fill) - fill.intensity) * sm;

    const tgtExp = lerpN(a.exp, b.exp) * expMult;
    renderer.toneMappingExposure += (tgtExp - renderer.toneMappingExposure) * sm;
    if (typeof isolateRenderer !== 'undefined') isolateRenderer.toneMappingExposure = renderer.toneMappingExposure;

    // Warm 3000K architectural plaza bollards, pavilion grazing strip & ground pools fade in smoothly at dusk!
    const lampOn = Math.pow(Math.max(0, (nightAmount - 0.22) / 0.78), 1.2);
    warmStripMat.emissiveIntensity = 0.04 + lampOn * 1.95;
    poolMat.opacity = lampOn * 0.44;
    aoMat.opacity = 0.62 - nightAmount * 0.26;
    mascotAccentLight.intensity = 0.12 + lampOn * 0.95;

    // Adaptive counter metal env reflection so midday stays crisp metallic, never flat white
    metal.envMapIntensity = 0.74 + nightAmount * 0.38;
    stone.envMapIntensity = 0.42 + nightAmount * 0.26;

    const tgtLed = lerpN(a.led, b.led);
    ledMaterials.forEach(m => { m.emissiveIntensity += (tgtLed - m.emissiveIntensity) * sm; });

    // Switch cached PMREM studio reflection map cleanly across phases
    const desiredEnv = nightAmount > 0.68 ? 'night' : (h >= 5.6 && h < 8.0) ? 'dawn' : (h >= 17.0 && h < 19.4) ? 'sunset' : 'day';
    applyStudioEnv(desiredEnv);

    // Sync glass HUD light/dark theme smoothly
    const isDayGlass = nightAmount < 0.36;
    if (lastUiDayFlag !== isDayGlass) {
      lastUiDayFlag = isDayGlass;
      document.body.classList.toggle('av-mode-day', isDayGlass);
      const tcMeta = document.querySelector('meta[name="theme-color"]');
      if (tcMeta) tcMeta.setAttribute('content', isDayGlass ? '#b8cfe0' : (nightAmount > 0.55 ? '#0d1320' : '#3a3454'));
    }

    // Sync clock readout chip
    const phaseName = (t < 0.5 ? a.label : b.label);
    const ft = fmtHour(h);
    const tag = `${ft}|${skyTimeMode}|${phaseName}`;
    if (tag !== lastClockText) {
      lastClockText = tag;
      if (clockTimeEl) clockTimeEl.textContent = ft;
      if (clockPhaseEl) clockPhaseEl.textContent = skyTimeMode === 'live' ? `LIVE · ${phaseName.toUpperCase()}` : skyTimeMode === 'cycle' ? `AUTO · ${phaseName.toUpperCase()}` : phaseName.toUpperCase();
      if (valHourEl) valHourEl.textContent = `${ft} · ${phaseName}`;
      if (valPhaseEl) valPhaseEl.textContent = skyTimeMode === 'live' ? 'Live Clock' : skyTimeMode === 'cycle' ? '24h Shift' : 'Manual';
      if (hourSlider && document.activeElement !== hourSlider) hourSlider.value = String(Math.floor(h * 60 / 5) * 5);
    }

    if (typeof isolatedLights !== 'undefined') {
      isolatedLights.children.forEach((copy, i) => {
        const source = [outdoorHemi, key, fill][i];
        if (source) {
          copy.color.copy(source.color);
          copy.intensity = source.intensity;
          if (copy.groundColor) copy.groundColor.copy(source.groundColor);
        }
      });
    }
  };

  // --- Floating 2D Reaction Particles ---
  const fxCanvas = $('#av-fx-canvas');
  const fxCtx = fxCanvas ? fxCanvas.getContext('2d') : null;
  const fxList = [];
  function resizeFX() {
    if (!fxCanvas) return;
    const dpr = Math.min(devicePixelRatio || 1, 2.5);
    fxCanvas.width = Math.max(1, Math.floor(innerWidth * dpr));
    fxCanvas.height = Math.max(1, Math.floor(innerHeight * dpr));
    if (fxCtx) fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeFX();
  window.addEventListener('resize', resizeFX);

  const tmpProj = new THREE.Vector3();
  function projectToScreen(wp) {
    tmpProj.copy(wp).project(camera);
    return { x: (tmpProj.x * 0.5 + 0.5) * innerWidth, y: (-tmpProj.y * 0.5 + 0.5) * innerHeight, vis: tmpProj.z >= -1 && tmpProj.z <= 1 };
  }

  // --- LIVE 3D Counter Touchscreen Tablet Updater (draws clicked mascot material spec!) ---
  function renderMascotToCounterTablet(spec) {
    if (typeof tc === 'undefined' || !tc || typeof tabletTexture === 'undefined') return;
    tc.setTransform(1.5, 0, 0, 1.5, 0, 0);
    const W = 1320, H = 880;
    tc.fillStyle = '#0d1320'; tc.fillRect(0, 0, W, H);
    // Top luxury header bar
    tc.fillStyle = '#151d2e'; tc.fillRect(0, 0, W, 132);
    tc.fillStyle = '#dc1a2b'; tc.fillRect(0, 126, W, 6);
    tc.fillStyle = '#f8fafc'; tc.font = '800 44px -apple-system,Inter,sans-serif'; tc.textAlign = 'left';
    tc.fillText('ArtViSi', 46, 72);
    const avW = tc.measureText ? tc.measureText('ArtViSi').width : 158;
    tc.fillStyle = '#dc1a2b'; tc.fillText('ON', 46 + avW, 72);
    tc.fillStyle = '#94a3b8'; tc.font = '600 22px -apple-system,Inter,sans-serif';
    tc.fillText('LIVE MASCOT MATERIAL INSPECTOR · 1:1 CNC SPEC', 46, 108);

    // Code pill + live side
    tc.fillStyle = '#dc1a2b';
    tc.fillRect(W - 290, 34, 240, 62);
    tc.fillStyle = '#ffffff'; tc.font = '800 30px -apple-system,Inter,sans-serif'; tc.textAlign = 'center';
    tc.fillText(spec.code || 'AV-OWL', W - 170, 76);

    // Material swatch + title
    tc.textAlign = 'left';
    tc.fillStyle = spec.swatch || '#dc1a2b';
    tc.fillRect(46, 168, 86, 86);
    tc.strokeStyle = 'rgba(255,255,255,0.45)'; tc.lineWidth = 4;
    tc.strokeRect(46, 168, 86, 86);

    tc.fillStyle = '#f8fafc'; tc.font = '800 40px -apple-system,Inter,sans-serif';
    tc.fillText((spec.name || '').slice(0, 42), 156, 208);
    tc.fillStyle = '#eab308'; tc.font = '700 24px -apple-system,Inter,sans-serif';
    tc.fillText(`${(spec.category || '').toUpperCase()}  ·  SIDE: ${(spec.side || 'DOUBLE').toUpperCase()}`, 156, 244);

    // 4 Big KPI metric boxes
    const kpis = [
      ['SIZE (W × H)', `${spec.widthMm} × ${spec.heightMm} mm`],
      ['THICKNESS', `${spec.thicknessMm} mm`],
      ['NET AREA', `${spec.areaSf} sf`],
      ['WEIGHT', `${spec.weightKg} kg`],
    ];
    kpis.forEach(([lbl, val], i) => {
      const bx = 46 + i * 310, by = 290, bw = 292, bh = 128;
      tc.fillStyle = '#162033'; tc.fillRect(bx, by, bw, bh);
      tc.strokeStyle = 'rgba(255,255,255,0.14)'; tc.lineWidth = 2; tc.strokeRect(bx, by, bw, bh);
      tc.fillStyle = '#94a3b8'; tc.font = '700 20px -apple-system,Inter,sans-serif';
      tc.fillText(lbl, bx + 20, by + 40);
      tc.fillStyle = i === 0 ? '#fde047' : '#ffffff'; tc.font = '800 30px -apple-system,Inter,sans-serif';
      tc.fillText(val, bx + 20, by + 92);
    });

    // Detailed fabrication specs table
    const rows = [
      ['MATERIAL GRADE', spec.material],
      ['SURFACE FINISH', spec.finish],
      ['LED LIGHTING', spec.led],
      ['SHEET / CNC', `${spec.sheet}  |  ${spec.kerf}`],
      ['FIXING / GLUE', spec.fixing],
      ['QTY / BATCH', `${spec.qty}  ·  ${spec.batch}`],
    ];
    rows.forEach(([k, v], i) => {
      const ry = 468 + i * 58;
      tc.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'transparent';
      tc.fillRect(46, ry - 34, W - 92, 50);
      tc.fillStyle = '#94a3b8'; tc.font = '700 21px -apple-system,Inter,sans-serif';
      tc.fillText(k, 62, ry);
      const isOff = k === 'LED LIGHTING' && /OFF/i.test(v || '');
      const isOn = k === 'LED LIGHTING' && /^ON/i.test(v || '');
      tc.fillStyle = isOff ? '#94a3b8' : isOn ? '#ff5c6c' : '#f1f5f9';
      tc.font = '600 22px -apple-system,Inter,sans-serif';
      tc.fillText(String(v || '—').slice(0, 74), 318, ry);
    });

    // Footer cross-section stack legend
    tc.fillStyle = '#151d2e'; tc.fillRect(0, H - 72, W, 72);
    tc.fillStyle = '#cbd5e1'; tc.font = '600 20px -apple-system,Inter,sans-serif';
    tc.fillText('STACK:  [BACK ACP 3mm] · [BLACK 8mm] · [PROUD CLEAR 3000K NEON 12mm (+9.8mm)] · [BLACK 8mm] · [FRONT ACP 3mm] · [GOLD/OPAL 3mm]', 46, H - 28);
    tabletTexture.needsUpdate = true;
  }

  // --- On-Screen Material Property Card Controller ---
  const propCard = $('#av-prop-card');
  const pullBox = $('#av-pull-box');
  const pullSlider = $('#av-p-pullslider');
  const pullVal = $('#av-p-pullval');
  const pullToggleBtn = $('#av-p-pulltoggle');
  const matStrip = $('#av-mat-strip');
  let activeSpec = null;

  function updatePropCard(spec, { open = true } = {}) {
    if (!spec) return;
    activeSpec = spec;
    $('#av-p-swatch').style.background = spec.swatch || '#dc1a2b';
    $('#av-p-code').textContent = spec.code || 'AV';
    $('#av-p-side').textContent = (spec.side || 'double').toUpperCase();
    $('#av-p-name').textContent = spec.name;
    $('#av-p-cat').textContent = spec.category;
    $('#av-p-wh').textContent = `${spec.widthMm} × ${spec.heightMm} mm`;
    $('#av-p-thk').textContent = `${spec.thicknessMm} mm`;
    $('#av-p-area').textContent = `${spec.areaSf} sf`;
    $('#av-p-wt').textContent = `${spec.weightKg} kg`;
    $('#av-p-mat').textContent = spec.material;
    $('#av-p-fin').textContent = spec.finish;
    const ledEl = $('#av-p-led');
    ledEl.textContent = spec.led;
    ledEl.className = /^ON/i.test(spec.led || '') ? 'led-on' : /OFF/i.test(spec.led || '') ? 'led-off' : '';
    $('#av-p-sheet').textContent = spec.sheet;
    $('#av-p-kerf').textContent = spec.kerf;
    $('#av-p-fix').textContent = spec.fixing;
    $('#av-p-qty').textContent = `${spec.qty} · ${spec.batch}`;
    $('#av-p-note').textContent = spec.notes || '';

    if (spec.canPull) {
      pullBox.style.display = 'flex';
      const pct = Math.round((spec.pullAmount || 0) * 100);
      pullSlider.value = String(pct);
      pullVal.textContent = `${pct}%`;
      pullToggleBtn.textContent = pct > 15 ? '↙ Push Back' : '↗ Slide Out';
    } else {
      pullBox.style.display = 'none';
    }

    $$('#av-mat-strip .av-mchip').forEach(b => b.classList.toggle('active', b.dataset.pid === spec.id));
    if (open && propCard) propCard.classList.add('open');

    // Sync directly onto the Counter's 3D touchscreen display!
    renderMascotToCounterTablet(spec);
  }

  // Mood pill
  const moodPill = $('#av-mood-pill'), moodIco = $('#av-mood-ico'), moodTxt = $('#av-mood-txt'), valMood = $('#av-val-mood');
  const MOOD_META = {
    idle:   ['🦉', 'Live Floating Mascot', 'Tap mascot to lock & inspect · Press BACK for full orbit'],
    happy:  ['😊', 'Happy & Proud', 'Double-sided clear neon core active'],
    dance:  ['💃', 'Party Dance!', 'Beak tap groove active'],
    tickle: ['🤣', 'Gudgudi Tickle!', 'Haha stop laughing!'],
    shy:    ['🥰', 'Shy Blush~', 'Blushing pink cheeks!'],
    scared: ['😱', 'Scared Blink!', 'Easy on the eyes!'],
    wave:   ['👋', 'Friendly Wave', 'Zero-seam shoulder socket'],
    walk:   ['🚶', 'Showroom Walk', 'Stepping forward & back'],
    love:   ['😍', 'Heart Eyes', 'Sending brand love!'],
    wink:   ['😉', 'Playful Wink', 'True 3D mouse eye-tracking'],
    sleepy: ['😴', 'Sleepy Owl', 'Tap to wake up'],
    run:    ['🏃', 'Run Away!', 'Whoa, too fast!'],
    angry:  ['😠', 'Feisty Owl', 'Gentle taps please'],
  };
  function onMoodChange(name, label, tone) {
    const [ico, title, sub] = MOOD_META[name] || ['🦉', label || name, ''];
    if (moodIco) moodIco.textContent = ico;
    if (moodTxt) moodTxt.innerHTML = `<b>${title}</b>${sub ? ' · ' + sub : ''}`;
    if (valMood) valMood.textContent = title.split(' ')[0];
    if (moodPill) moodPill.className = 'av-mood-pill' + (tone ? ' ' + tone : '');
    $$('#av-mood-grid .av-chip').forEach(b => b.classList.toggle('active', b.dataset.mood === name));
  }

  let owlMascot = null;
  function onFX(kind, textStr, color, count = 1, clientX, clientY) {
    if (!fxCtx || !owlMascot || !document.body.classList.contains('av-studio-active')) return;
    let sx = clientX, sy = clientY;
    if (typeof sx !== 'number' || typeof sy !== 'number') {
      const p = projectToScreen(owlMascot.getWorldHeadTop());
      if (!p.vis) return;
      sx = p.x; sy = p.y - 10;
    }
    if (kind === 'word') {
      fxList.push({ kind: 'word', text: textStr, color: color || '#fde047', x: sx + (Math.random() - 0.5) * 30, y: sy - 10, vx: (Math.random() - 0.5) * 22, vy: -52, life: 0, max: 1.2 });
    } else if (kind === 'dust') {
      for (let i = 0; i < count; i++) fxList.push({ kind: 'dust', color: color || '#fde68a', x: sx + (Math.random() - 0.5) * 44, y: sy + 90, vx: (Math.random() - 0.5) * 65, vy: -22 - Math.random() * 24, r: 4 + Math.random() * 5, life: 0, max: 0.58 });
    } else {
      for (let i = 0; i < Math.max(1, count); i++) {
        const a = Math.random() * Math.PI * 2, sp = 26 + Math.random() * 68;
        fxList.push({ kind: 'sym', text: textStr || '✦', color: color || '#fde047', x: sx + (Math.random() - 0.5) * 24, y: sy + (Math.random() - 0.5) * 16, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 38, size: 13 + Math.random() * 8, life: 0, max: 0.95 });
      }
    }
    if (fxList.length > 68) fxList.splice(0, fxList.length - 68);
  }

  // Initialize PMREM immediately for current real time
  applyStudioEnv(currentHour >= 20 || currentHour < 5.5 ? 'night' : currentHour < 8 ? 'dawn' : currentHour >= 17 ? 'sunset' : 'day');

  // --- Mount 60" (5 ft, +1 ft bigger!) Double-Sided Owl Mascot OUTSIDE the inner circle (innerInlay ends at +3.875 m, groundRing at +2.36 m)
  //     with its base FLOATING EXACTLY 1.00 ft (304.8 mm) above the travertine plaza floor (y = -0.065 m)! ---
  const MASCOT_HOME_Z = 4.92;
  const PLAZA_FLOOR_Y = -0.065;
  const FLOAT_GAP_M = 0.3048; // Exact 1.00 foot (12 inches = 304.8 mm) clear air gap!
  const PLINTH_UNDER_OFFSET = 0.028; // Lowest point of machined under-hull is -0.028 m local
  const MASCOT_BASE_Y = PLAZA_FLOOR_Y + FLOAT_GAP_M + PLINTH_UNDER_OFFSET; // +0.2678 m
  const DEFAULT_SIZE_IN = 60; // 5 ft = 1524.0 mm (+1 ft bigger than 48")

  owlMascot = createArtVisionOwlMascot(THREE, {
    maps: cgiMaps,
    hasEnv: !!scene.environment,
    includeTurntable: true,
    heightMeters: DEFAULT_SIZE_IN * 0.0254,
    defaultSizeInches: DEFAULT_SIZE_IN,
    spinEnabled: true,
    spinSpeed: 0.52,
    redGlow: 1.15,
    haloMode: 'warm',
    onMoodChange,
    onFX,
    onPartSelect: (spec) => updatePropCard(spec, { open: true }),
  });
  owlMascot.root.position.set(0, MASCOT_BASE_Y, MASCOT_HOME_Z);
  model.add(owlMascot.root);
  window.artvisionOwl = owlMascot;

  // Populate quick-pick 16-part strip inside the property card
  if (matStrip) {
    const cat = owlMascot.getCatalog();
    matStrip.innerHTML = cat.map(p => `<button class="av-mchip" data-pid="${p.id}" data-side="${p.side}" title="${p.name}"><i style="background:${p.swatch}"></i>${p.code} ${p.shortName}</button>`).join('');
    matStrip.addEventListener('click', (e) => {
      const btn = e.target.closest('.av-mchip');
      if (!btn) return;
      const spec = owlMascot.selectPart(btn.dataset.pid, btn.dataset.side, { notify: true });
      if (spec && spec.canPull && spec.pullAmount < 0.15) {
        owlMascot.setPartPull(spec.id, spec.side, 0.72);
        updatePropCard(owlMascot.getPartSpecs(spec.id, spec.side), { open: true });
      }
    });
  }

  // Pre-render full mascot summary onto the Counter's 3D tablet screen (keep card hidden until user clicks!)
  const initTabletSpec = () => renderMascotToCounterTablet(activeSpec || owlMascot.getMascotSummary());
  setTimeout(initTabletSpec, 400);
  if (typeof brandImage !== 'undefined' && brandImage && brandImage.addEventListener) {
    brandImage.addEventListener('load', () => setTimeout(initTabletSpec, 60), { once: true });
  }

  // Ultra-thin flush floor marker ring + soft 3000K downward projected floor glow (1 ft below floating base!)
  const floatFloorGroup = new THREE.Group();
  floatFloorGroup.position.set(0, 0, MASCOT_HOME_Z);
  const floatInlayRing = new THREE.Mesh(
    new THREE.RingGeometry(0.545, 0.575, 84),
    new THREE.MeshStandardMaterial({ color: 0x9e8c62, metalness: 0.65, roughness: 0.34 })
  );
  floatInlayRing.rotation.x = -Math.PI / 2; floatInlayRing.position.y = PLAZA_FLOOR_Y + 0.0022;
  floatFloorGroup.add(floatInlayRing);
  const floatInlayInner = new THREE.Mesh(
    new THREE.RingGeometry(0.32, 0.335, 64),
    new THREE.MeshStandardMaterial({ color: 0x6c727d, metalness: 0.52, roughness: 0.42 })
  );
  floatInlayInner.rotation.x = -Math.PI / 2; floatInlayInner.position.y = PLAZA_FLOOR_Y + 0.0020;
  floatFloorGroup.add(floatInlayInner);
  const floatGlowFloorMat = new THREE.MeshBasicMaterial({
    map: cgiMaps.warmBloomTex || warmPoolTex,
    color: 0xffe0ad,
    transparent: true,
    opacity: 0.24,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const floatGlowFloor = new THREE.Mesh(new THREE.PlaneGeometry(1.78, 1.78), floatGlowFloorMat);
  floatGlowFloor.rotation.x = -Math.PI / 2; floatGlowFloor.position.y = PLAZA_FLOOR_Y + 0.0038;
  floatFloorGroup.add(floatGlowFloor);
  model.add(floatFloorGroup);

  // Explode callout labels (including Center Clear Frosted Acrylic Neon Core!)
  const tagHost = $('#av-layer-tags');
  const tagDefs = [
    { label: 'C1 · <span>12mm Proud Clear Warm-Neon (+9.8 mm)</span>', z: 0.0, y: 2.08 },
    { label: 'B0-F · <span>8mm Black Base (Front)</span>', z: 0.38, y: 1.58 },
    { label: 'S1–S3 · <span>3mm Brushed Silver ACP</span>', z: 0.74, y: 1.05 },
    { label: 'G1–G4 · <span>3mm 24K Champagne Gold</span>', z: 1.22, y: 0.56 },
    { label: 'W2/W3 · <span>3000K Warm Eye Neon</span> · R3 Beak OFF', z: 2.15, y: 0.20 },
    { label: 'BACK · <span>Full Mirror Reverse Stack</span>', z: -0.95, y: 1.32 },
  ];
  const tagEls = tagDefs.map(d => {
    const el = document.createElement('div'); el.className = 'av-ltag'; el.innerHTML = d.label;
    if (tagHost) tagHost.appendChild(el);
    return { ...d, el };
  });

  window.__syncOwlExplode = (progress) => {
    if (!owlMascot) return;
    owlMascot.setExternalExplode(progress);
    const mz = MASCOT_HOME_Z + progress * 0.42;
    owlMascot.root.position.z = mz;
    floatFloorGroup.position.z = mz;
    mascotAO.position.z = mz;
    $('#av-explode-btn')?.classList.toggle('active', exploded || progress > 0.02);
    $('#av-cnt-explode')?.classList.toggle('active', exploded || progress > 0.02);
  };

  // Per-frame mascot update + subtle natural counter red drawer glow + FX
  const tickleMeter = $('#av-tickle-meter'), tickleFill = $('#av-tickle-fill');
  const tagVec = new THREE.Vector3();
  let userRedGlow = 1.15;

  window.__updateOwlCounter = (dt, tMs) => {
    if (!owlMascot) return;
    const nb = typeof nightAmount === 'number' ? nightAmount : 0.25;
    owlMascot.update(dt, camera, nb);
    // Serene 1-foot mid-air magnetic levitation hover (±16 mm gentle bob!)
    const hoverBob = Math.sin(tMs * 0.00145) * 0.016;
    owlMascot.root.position.y = MASCOT_BASE_Y + hoverBob;
    const aoScale = 1.0 + hoverBob * 2.4;
    mascotAO.scale.set(aoScale, aoScale, 1);
    mascotAOMat.opacity = (0.46 - nb * 0.14) - hoverBob * 1.4;
    floatGlowFloorMat.opacity = (0.14 + nb * 0.46) * (0.94 + Math.sin(tMs * 0.0022) * 0.06) * userRedGlow;

    const pulse = 0.95 + Math.sin(tMs * 0.0024) * 0.05;
    const redBoost = userRedGlow * (0.18 + nb * 1.18) * pulse;
    if (typeof acrylicRed !== 'undefined' && acrylicRed && acrylicRed.emissive) {
      acrylicRed.emissiveIntensity = Math.min(0.75, 0.05 + nb * 0.48 * userRedGlow * pulse);
    }
    if (typeof accent !== 'undefined' && accent && accent.emissive) {
      accent.emissiveIntensity = Math.min(0.85, 0.16 * redBoost);
    }
    counterRedGlowLight.intensity = 0.08 + nb * 1.15 * userRedGlow * pulse;

    const tl = owlMascot.state.tickleLevel || 0;
    if (tickleMeter && tickleFill) {
      tickleMeter.classList.toggle('show', tl > 0.06 && document.body.classList.contains('av-studio-active'));
      tickleFill.style.height = Math.round(Math.min(100, tl * 100)) + '%';
    }

    const expAmt = Math.max(owlMascot.state.manualExplode || 0, Math.min(1, owlMascot.state.externalExplode || 0));
    const showTags = expAmt > 0.22 && document.body.classList.contains('av-studio-active') && camera.position.distanceTo(owlMascot.root.position) < 9.5;
    for (const tg of tagEls) {
      if (!showTags) { tg.el.style.opacity = '0'; continue; }
      tagVec.set(0, tg.y - 0.1, tg.z * expAmt);
      owlMascot.bodyRig.localToWorld(tagVec);
      const sp = projectToScreen(tagVec);
      if (!sp.vis) { tg.el.style.opacity = '0'; continue; }
      tg.el.style.left = sp.x + 'px'; tg.el.style.top = sp.y + 'px';
      tg.el.style.opacity = String(Math.min(0.95, (expAmt - 0.22) * 2.5));
    }

    if (fxCtx && fxCanvas) {
      fxCtx.clearRect(0, 0, innerWidth, innerHeight);
      for (let i = fxList.length - 1; i >= 0; i--) {
        const p = fxList[i]; p.life += dt;
        if (p.life >= p.max) { fxList.splice(i, 1); continue; }
        const a = 1 - p.life / p.max; p.x += p.vx * dt; p.y += p.vy * dt;
        fxCtx.save(); fxCtx.globalAlpha = Math.max(0, Math.min(1, a * 1.25));
        if (p.kind === 'dust') {
          fxCtx.fillStyle = p.color; fxCtx.beginPath(); fxCtx.arc(p.x, p.y, p.r * (0.6 + (1 - a) * 0.9), 0, Math.PI * 2); fxCtx.fill();
        } else if (p.kind === 'word') {
          fxCtx.font = '800 13.5px -apple-system,Inter,sans-serif'; fxCtx.textAlign = 'center';
          fxCtx.lineWidth = 3.5; fxCtx.strokeStyle = 'rgba(8,11,18,0.84)'; fxCtx.strokeText(p.text, p.x, p.y);
          fxCtx.fillStyle = p.color; fxCtx.fillText(p.text, p.x, p.y);
        } else {
          fxCtx.font = `700 ${Math.round(p.size)}px sans-serif`; fxCtx.textAlign = 'center';
          fxCtx.fillStyle = p.color; fxCtx.fillText(p.text, p.x, p.y);
        }
        fxCtx.restore();
      }
    }
  };

  // --- Interactive Eye Tracking + Touch Zones + Direct 3D Material Grab / Pull! ---
  let grabMode = false;
  let owlPress = null;
  let activeGrabInfo = null;
  window.__owlGrabActive = false;

  const grabBtn = $('#av-grab-btn');
  function setGrabMode(on) {
    grabMode = !!on;
    grabBtn?.classList.toggle('grab-active', grabMode);
    if (grabMode) {
      if (moodIco) moodIco.textContent = '✋';
      if (moodTxt) moodTxt.innerHTML = '<b>Material Grab ON</b> · Drag any mascot acrylic / ACP sheet to pull it out!';
      if (moodPill) moodPill.className = 'av-mood-pill grab';
      // Gently pause spin while user grabs & inspects individual materials
      owlMascot.setSpin(false);
      $('#av-spin-btn')?.classList.remove('active');
    } else {
      onMoodChange(owlMascot.state.expr || 'idle');
    }
  }
  grabBtn?.addEventListener('click', () => setGrabMode(!grabMode));

  window.addEventListener('pointermove', (e) => {
    if (!owlMascot || !document.body.classList.contains('av-studio-active')) return;
    if (activeGrabInfo) {
      const res = owlMascot.dragGrab(e.clientX, e.clientY);
      if (res) {
        const pct = Math.round(res.amount * 100);
        const mm = Math.round(res.amount * 240);
        if (pullSlider) pullSlider.value = String(pct);
        if (pullVal) pullVal.textContent = `${pct}% (+${mm} mm)`;
        if (pullToggleBtn) pullToggleBtn.textContent = pct > 15 ? '↙ Push Back' : '↗ Slide Out';
        if (moodTxt && activeSpec) moodTxt.innerHTML = `<b>✋ ${activeSpec.code} ${activeSpec.shortName}</b> · Pulled +${mm} mm (${activeSpec.widthMm}×${activeSpec.heightMm}×${activeSpec.thicknessMm} mm)`;
      }
      renderer.domElement.style.cursor = 'grabbing';
      return;
    }
    owlMascot.handlePointerMove(e.clientX, e.clientY, e.buttons, renderer.domElement, camera);
    if (drag) { renderer.domElement.style.cursor = 'grabbing'; return; }
    const hitM = owlMascot.pickMaterial(e.clientX, e.clientY, renderer.domElement, camera);
    renderer.domElement.style.cursor = hitM ? ((grabMode || e.shiftKey) ? 'grab' : 'pointer') : 'grab';
  }, { passive: true });

  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    owlPress = { x: e.clientX, y: e.clientY, t: performance.now() };
    if ((grabMode || e.shiftKey) && owlMascot) {
      const hitM = owlMascot.pickMaterial(e.clientX, e.clientY, renderer.domElement, camera);
      if (hitM) {
        const started = owlMascot.beginGrab(hitM.partId, hitM.side, e.clientX, e.clientY, renderer.domElement, camera);
        if (started) {
          activeGrabInfo = hitM;
          window.__owlGrabActive = true;
          drag = false;
          focusTween = null;
          e.stopImmediatePropagation();
        }
      }
    }
  }, true);

  renderer.domElement.addEventListener('pointerup', (e) => {
    if (activeGrabInfo) {
      owlMascot.endGrab();
      activeGrabInfo = null;
      window.__owlGrabActive = false;
      owlPress = null;
      e.stopImmediatePropagation();
      return;
    }
    if (!owlPress || !owlMascot) return;
    const dist = Math.hypot(e.clientX - owlPress.x, e.clientY - owlPress.y);
    const held = performance.now() - owlPress.t;
    owlPress = null;
    if (dist > 8 || (typeof touchPointers !== 'undefined' && touchPointers.size > 1)) return;

    // Pick exact physical material first so property card + 3D Counter display ALWAYS update accurately!
    const hitM = owlMascot.pickMaterial(e.clientX, e.clientY, renderer.domElement, camera);
    const hitZ = owlMascot.pickZone(e.clientX, e.clientY, renderer.domElement, camera);
    if (hitM) {
      const wasFocused = mascotFocusMode;
      enterMascotFocus({ zoom: !wasFocused });
      owlMascot.selectPart(hitM.partId, hitM.side, { notify: true });
      if (!grabMode && hitZ) owlMascot.handleZoneTap(hitZ.zone, held, e.clientX, e.clientY);
      else if (!wasFocused) owlMascot.setExpression('wave', 2.4);
      e.stopImmediatePropagation();
    } else if (hitZ) {
      const wasFocused = mascotFocusMode;
      enterMascotFocus({ zoom: !wasFocused });
      owlMascot.selectPart('summary', 'double', { notify: true });
      owlMascot.handleZoneTap(hitZ.zone, held, e.clientX, e.clientY);
      e.stopImmediatePropagation();
    } else if (mascotFocusMode) {
      // EXCLUSIVE LOCK: While mascot is selected, clicking anything outside the mascot is completely ignored!
      e.stopImmediatePropagation();
    }
  }, true);

  function releaseAllPointers() {
    drag = false;
    if (typeof touchPointers !== 'undefined') touchPointers.clear();
    if (activeGrabInfo) { owlMascot.endGrab(); activeGrabInfo = null; window.__owlGrabActive = false; }
  }
  window.addEventListener('pointercancel', releaseAllPointers);
  window.addEventListener('blur', releaseAllPointers);
  document.addEventListener('visibilitychange', () => { if (document.hidden) releaseAllPointers(); });

  // Property Card Controls
  $('#av-p-close')?.addEventListener('click', () => {
    propCard?.classList.remove('open');
    owlMascot.selectPart(null, 'front', { notify: false });
  });
  $('#av-p-summary-btn')?.addEventListener('click', () => owlMascot.selectPart('summary', 'double', { notify: true }));
  pullSlider?.addEventListener('input', (e) => {
    if (!activeSpec || !activeSpec.canPull) return;
    const amt = Number(e.target.value) / 100;
    owlMascot.setPartPull(activeSpec.id, activeSpec.side, amt);
    activeSpec.pullAmount = amt;
    pullVal.textContent = `${Math.round(amt * 100)}% (+${Math.round(amt * 240)} mm)`;
    pullToggleBtn.textContent = amt > 0.15 ? '↙ Push Back' : '↗ Slide Out';
  });
  pullToggleBtn?.addEventListener('click', () => {
    if (!activeSpec || !activeSpec.canPull) return;
    const next = (activeSpec.pullAmount || 0) > 0.15 ? 0 : 0.95;
    owlMascot.setPartPull(activeSpec.id, activeSpec.side, next);
    activeSpec.pullAmount = next;
    pullSlider.value = String(Math.round(next * 100));
    pullVal.textContent = `${Math.round(next * 100)}% (+${Math.round(next * 240)} mm)`;
    pullToggleBtn.textContent = next > 0.15 ? '↙ Push Back' : '↗ Slide Out';
  });
  function doResetPulls() {
    owlMascot.resetAllPulls();
    if (activeSpec) {
      activeSpec.pullAmount = 0;
      if (pullSlider) pullSlider.value = '0';
      if (pullVal) pullVal.textContent = '0%';
      if (pullToggleBtn) pullToggleBtn.textContent = '↗ Slide Out';
    }
  }
  $('#av-p-resetall')?.addEventListener('click', doResetPulls);
  $('#av-reset-pulls-btn')?.addEventListener('click', doResetPulls);
  $('#av-open-props-btn')?.addEventListener('click', () => {
    updatePropCard(activeSpec || owlMascot.getMascotSummary(), { open: true });
  });

  // --- Header & Drawer Time-of-Day / Automatic Real-Time Shift Wiring ---
  function setTimeMode(mode, manualHour) {
    if (mode === 'auto' || mode === 'live') {
      skyTimeMode = 'live';
      currentHour = getRealLocalHour();
    } else if (mode === 'cycle') {
      skyTimeMode = 'cycle';
    } else {
      skyTimeMode = 'manual';
      if (typeof manualHour === 'number') currentHour = manualHour;
    }
    clockBtn?.classList.toggle('cycling', skyTimeMode === 'cycle');
    $('#av-sky-live')?.classList.toggle('active', skyTimeMode === 'live');
    $('#av-sky-cycle')?.classList.toggle('active', skyTimeMode === 'cycle');
    $$('[data-av-tod]').forEach(b => {
      const k = b.dataset.avTod;
      const act = (k === 'auto' && (skyTimeMode === 'live' || skyTimeMode === 'cycle')) ||
                  (skyTimeMode === 'manual' && ((k === 'day' && currentHour >= 8 && currentHour < 16.8) || (k === 'sunset' && currentHour >= 16.8 && currentHour < 19.6) || (k === 'night' && (currentHour >= 19.6 || currentHour < 6.0))));
      b.classList.toggle('active', act);
    });
  }

  $$('[data-av-tod]').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.avTod;
    if (k === 'auto') setTimeMode('live');
    else if (k === 'day') setTimeMode('manual', 11.5);
    else if (k === 'sunset') setTimeMode('manual', 18.18);
    else if (k === 'night') setTimeMode('manual', 21.6);
  }));
  clockBtn?.addEventListener('click', () => setTimeMode(skyTimeMode === 'cycle' ? 'live' : 'cycle'));
  $('#av-sky-live')?.addEventListener('click', () => setTimeMode('live'));
  $('#av-sky-cycle')?.addEventListener('click', () => setTimeMode(skyTimeMode === 'cycle' ? 'live' : 'cycle'));

  hourSlider?.addEventListener('input', (e) => setTimeMode('manual', Number(e.target.value) / 60));
  $$('[data-av-hour]').forEach(b => b.addEventListener('click', () => setTimeMode('manual', Number(b.dataset.avHour) / 60)));
  $('#av-exp-slider')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    expMult = v / 100;
    const el = $('#av-val-exp'); if (el) el.textContent = `${v}%`;
  });

  // Override legacy hotkey 'n' / setOutdoorMode seamlessly
  window.__onAvOutdoorMode = (mode) => {
    if (mode === 'day') setTimeMode('manual', 11.5);
    else if (mode === 'sunset') setTimeMode('manual', 18.18);
    else if (mode === 'night') setTimeMode('manual', 21.6);
  };

  // Start immediately in AUTO LIVE TIME (natural local real-time solar lighting!)
  setTimeMode('live');
  window.__updateNaturalSky(0.5);

  // Sync tab visibility
  const hudEls = ['#av-back-btn', '#av-mood-pill', '#av-bottom-dock', '#av-drawer', '#av-prop-card', '#av-fx-canvas', '#av-layer-tags', '#av-tickle-meter'];
  function syncStudioTabUI(tabName) {
    const isStudio = tabName === 'studio';
    document.body.classList.toggle('av-studio-active', isStudio);
    hudEls.forEach(sel => { const el = $(sel); if (el) el.style.display = isStudio ? '' : 'none'; });
    if (isStudio) setTimeout(() => { resize(); resizeFX(); }, 40);
  }
  $$('header nav button').forEach(b => b.addEventListener('click', () => syncStudioTabUI(b.dataset.tab)));
  $('#explore')?.addEventListener('click', () => syncStudioTabUI('services'));

  const fsBtn = $('#av-fs-btn');
  function toggleUniversalFullscreen() {
    const doc = document, el = doc.documentElement;
    const fsEl = doc.fullscreenElement || doc.webkitFullscreenElement || doc.msFullscreenElement;
    if (fsEl) {
      const exit = doc.exitFullscreen || doc.webkitExitFullscreen || doc.msExitFullscreen;
      if (exit) Promise.resolve(exit.call(doc)).catch(() => {});
      doc.body.classList.remove('av-pseudo-fs');
      fsBtn?.classList.remove('active');
      return;
    }
    const req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
    if (req && !/iPhone|iPod/i.test(navigator.userAgent || '')) {
      try {
        const res = req.call(el);
        if (res && typeof res.catch === 'function') {
          res.catch(() => {
            doc.body.classList.toggle('av-pseudo-fs');
            fsBtn?.classList.toggle('active', doc.body.classList.contains('av-pseudo-fs'));
            setTimeout(() => { resize(); resizeFX(); }, 80);
          });
        }
        return;
      } catch {}
    }
    // Graceful immersion fullscreen fallback for iPhone Safari / embedded iframes
    doc.body.classList.toggle('av-pseudo-fs');
    fsBtn?.classList.toggle('active', doc.body.classList.contains('av-pseudo-fs'));
    setTimeout(() => { resize(); resizeFX(); }, 80);
  }
  fsBtn?.addEventListener('click', toggleUniversalFullscreen);
  $('#av-exit-fs')?.addEventListener('click', toggleUniversalFullscreen);
  for (const ev of ['fullscreenchange', 'webkitfullscreenchange', 'MSFullscreenChange']) {
    document.addEventListener(ev, () => {
      const on = !!(document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement);
      fsBtn?.classList.toggle('active', on);
      setTimeout(() => { resize(); resizeFX(); }, 80);
    });
  }

  // Mascot Exclusive Focus Mode State (when active: ONLY mascot accepts click/touch + BIG ← BACK button shown!)
  let mascotFocusMode = false;
  window.__mascotFocusMode = false;
  const backBtn = $('#av-back-btn');

  // Camera presets (calibrated for wider panoramic plaza + 5 ft floating mascot outside inner circle at z = +4.92 m!)
  const CAM_PRESETS = {
    hero:   { center: [0, 1.05, 1.15], radius: 12.80, elev: 0.24, angle: 0.44 },
    front:  { center: [0, 1.05, 1.45], radius: 11.40, elev: 0.14, angle: 0.0 },
    mascot: { center: [0, 1.00, MASCOT_HOME_Z], radius: 3.95, elev: 0.07, angle: 0.18 },
    side:   { center: [0, 1.00, MASCOT_HOME_Z], radius: 3.75, elev: 0.06, angle: Math.PI * 0.48 },
    back:   { center: [0, 1.05, 1.15], radius: 12.40, elev: 0.22, angle: Math.PI },
    tablet: { center: [0.08, 1.24, 0.18], radius: 1.56, elev: 0.56, angle: 0.04 },
  };

  function setOrbitUI(on) {
    orbit.classList.toggle('selected', on);
    const ob = $('#av-orbit-btn');
    if (ob) { ob.classList.toggle('active', on); ob.classList.toggle('live-orbit', on); }
  }

  function enterMascotFocus({ zoom = true, angleOverride } = {}) {
    mascotFocusMode = true;
    window.__mascotFocusMode = true;
    document.body.classList.add('av-mascot-focus');
    if (typeof clearCounterIsolation === 'function' && isolationRoot) clearCounterIsolation();
    auto = false;
    setOrbitUI(false);
    if (zoom) {
      const inches = owlMascot.state.sizeInches || DEFAULT_SIZE_IN;
      const hm = inches * 0.0254;
      const cy = PLAZA_FLOOR_Y + FLOAT_GAP_M * 0.72 + hm * 0.52;
      const rad = Math.max(2.65, (inches / 60) * (innerWidth < 700 ? 4.85 : 3.95));
      focusTween = {
        center: new THREE.Vector3(0, cy, owlMascot.root.position.z),
        radius: rad,
        elev: 0.07,
        angle: typeof angleOverride === 'number' ? angleOverride : 0.18,
        speed: 5.4,
      };
    }
    $$('[data-av-cam]').forEach(b => b.classList.toggle('active', b.dataset.avCam === 'mascot'));
    if (moodIco) moodIco.textContent = '🔒';
    if (moodTxt) moodTxt.innerHTML = '<b>Mascot Selected</b> · Only mascot is clickable — Tap <b>BACK</b> for full live view';
  }

  function leaveMascotFocusFlag() {
    mascotFocusMode = false;
    window.__mascotFocusMode = false;
    document.body.classList.remove('av-mascot-focus');
  }

  function goCam(key, { keepOrbit = false, widePullback = false } = {}) {
    const p = CAM_PRESETS[key]; if (!p) return;
    if (key === 'mascot') {
      enterMascotFocus({ zoom: true });
      if (!activeSpec) updatePropCard(owlMascot.getMascotSummary(), { open: false });
      return;
    }
    if (key === 'side' && mascotFocusMode) {
      enterMascotFocus({ zoom: true, angleOverride: Math.PI * 0.48 });
      $$('[data-av-cam]').forEach(b => b.classList.toggle('active', b.dataset.avCam === 'side'));
      return;
    }
    if (typeof clearCounterIsolation === 'function' && isolationRoot) clearCounterIsolation();
    if (key !== 'side') leaveMascotFocusFlag();
    auto = !!keepOrbit;
    ambientAutoOrbit = !!keepOrbit;
    setOrbitUI(auto);
    const c = p.center.slice();
    let rad = p.radius;
    if (key === 'hero' || key === 'front' || key === 'back') {
      const mobileMul = innerWidth < 700 ? 1.24 : 1.0;
      rad = p.radius * mobileMul + (widePullback ? 1.15 : 0);
    } else if (key === 'side') {
      const inches = owlMascot.state.sizeInches || DEFAULT_SIZE_IN;
      const hm = inches * 0.0254;
      c[1] = PLAZA_FLOOR_Y + FLOAT_GAP_M * 0.72 + hm * 0.52;
      c[2] = owlMascot.root.position.z;
      rad = Math.max(2.5, (inches / 60) * (innerWidth < 700 ? 4.6 : 3.75));
    }
    focusTween = {
      center: new THREE.Vector3(c[0], c[1], c[2]),
      radius: rad,
      elev: widePullback ? 0.25 : p.elev,
      angle: keepOrbit ? undefined : p.angle,
      keepOrbit: !!keepOrbit,
      speed: widePullback ? 3.4 : 4.8,
    };
    $$('[data-av-cam]').forEach(b => b.classList.toggle('active', b.dataset.avCam === key));
  }
  $$('[data-av-cam]').forEach(b => b.addEventListener('click', () => goCam(b.dataset.avCam)));
  $('#av-tablet-cam')?.addEventListener('click', () => { leaveMascotFocusFlag(); goCam('tablet'); toggleDrawer(false); });

  // Bottom dock toggles
  const spinBtn = $('#av-spin-btn');
  spinBtn?.addEventListener('click', () => {
    const next = !owlMascot.state.spinEnabled;
    owlMascot.setSpin(next);
    spinBtn.classList.toggle('active', next);
  });
  const expBtn = $('#av-explode-btn');
  expBtn?.addEventListener('click', () => {
    setExploded(!exploded);
    expBtn.classList.toggle('active', exploded);
    $('#av-cnt-explode')?.classList.toggle('active', exploded);
  });
  const orbBtn = $('#av-orbit-btn');
  if (orbBtn) {
    setOrbitUI(auto);
    orbBtn.addEventListener('click', () => {
      auto = !auto;
      ambientAutoOrbit = auto;
      lastManualAt = 0;
      setOrbitUI(auto);
    });
  }

  // Slide-over Drawer
  const drawer = $('#av-drawer'), drawerBtn = $('#av-drawer-btn');
  function toggleDrawer(force) {
    if (!drawer) return;
    const open = typeof force === 'boolean' ? force : !drawer.classList.contains('open');
    drawer.classList.toggle('open', open);
    drawerBtn?.classList.toggle('active', open);
    drawerBtn?.setAttribute('aria-expanded', String(open));
  }
  drawerBtn?.addEventListener('click', () => toggleDrawer());
  $('#av-drawer-close')?.addEventListener('click', () => toggleDrawer(false));

  $$('[data-av-dtab]').forEach(b => b.addEventListener('click', () => {
    const t = b.dataset.avDtab;
    $$('[data-av-dtab]').forEach(x => x.classList.toggle('active', x.dataset.avDtab === t));
    $$('[data-av-dpane]').forEach(p => p.classList.toggle('active', p.dataset.avDpane === t));
  }));

  // Mascot Drawer Controls
  $$('#av-mood-grid .av-chip').forEach(b => b.addEventListener('click', () => {
    const m = b.dataset.mood;
    owlMascot.sfx?.ensure?.();
    owlMascot.setExpression(m, (m === 'idle' || m === 'dance' || m === 'walk' || m === 'sleepy') ? 0 : 4.2);
  }));

  const sizeSlider = $('#av-size-slider'), valSize = $('#av-val-size');
  sizeSlider?.addEventListener('input', (e) => {
    const inches = Number(e.target.value);
    owlMascot.setSizeInches(inches);
    const ft = (inches / 12); if (valSize) valSize.textContent = `${inches}" (${Number.isInteger(ft)?ft:ft.toFixed(1)} ft) · ${Math.round(inches * 25.4)} mm`;
    // Live-refresh displayed property card & 3D Counter tablet dimensions!
    const refreshed = activeSpec && activeSpec.id !== 'summary'
      ? owlMascot.getPartSpecs(activeSpec.id, activeSpec.side)
      : owlMascot.getMascotSummary();
    if (refreshed) updatePropCard(refreshed, { open: propCard?.classList.contains('open') });
  });

  const mexpSlider = $('#av-mexp-slider'), valMexp = $('#av-val-mexp');
  mexpSlider?.addEventListener('input', (e) => {
    const pct = Number(e.target.value);
    owlMascot.setManualExplode(pct / 100);
    if (valMexp) valMexp.textContent = `${pct}%`;
  });

  const rglowSlider = $('#av-rglow-slider'), valRglow = $('#av-val-rglow');
  rglowSlider?.addEventListener('input', (e) => {
    const pct = Number(e.target.value);
    userRedGlow = pct / 100;
    owlMascot.setRedGlow(userRedGlow);
    if (valRglow) valRglow.textContent = `${pct}%`;
  });

  const speedSlider = $('#av-speed-slider'), valSpeed = $('#av-val-speed');
  speedSlider?.addEventListener('input', (e) => {
    const v = Number(e.target.value) / 100;
    owlMascot.setSpinSpeed(v);
    if (v > 0 && !owlMascot.state.spinEnabled) { owlMascot.setSpin(true); spinBtn?.classList.add('active'); }
    if (valSpeed) valSpeed.textContent = `${v.toFixed(2)}×`;
  });

  $$('#av-halo-grid .av-chip').forEach(b => b.addEventListener('click', () => {
    owlMascot.setHaloMode(b.dataset.halo);
    $$('#av-halo-grid .av-chip').forEach(x => x.classList.toggle('active', x === b));
  }));

  $('#av-walk-toggle')?.addEventListener('click', function () {
    const next = !owlMascot.state.walkEnabled; owlMascot.setWalk(next);
    this.classList.toggle('active', next); this.textContent = `🦶 Walk: ${next ? 'ON' : 'OFF'}`;
  });
  $('#av-sfx-toggle')?.addEventListener('click', function () {
    const next = !owlMascot.sfx.enabled; owlMascot.setSound(next);
    this.classList.toggle('active', next); this.textContent = next ? '🔊 Sound: ON' : '🔇 Sound: OFF';
  });

  // Counter Drawer Controls
  $$('[data-av-stage]').forEach(b => b.addEventListener('click', () => {
    const s = b.dataset.avStage;
    if (s === 'full') $('#showroom')?.click();
    else if (s === 'counter') $('#counterOnly')?.click();
    else if (s === 'cinema') { document.body.classList.toggle('cinema'); toggleDrawer(false); }
    $$('[data-av-stage]').forEach(x => x.classList.toggle('active', x === b && s !== 'cinema'));
  }));
  $$('[data-av-finish]').forEach(b => b.addEventListener('click', () => {
    $(`.swatch[data-finish="${b.dataset.avFinish}"]`)?.click();
    $$('[data-av-finish]').forEach(x => x.classList.toggle('active', x === b));
  }));
  $('#av-cnt-explode')?.addEventListener('click', () => {
    setExploded(!exploded);
    expBtn?.classList.toggle('active', exploded);
    $('#av-cnt-explode')?.classList.toggle('active', exploded);
  });
  $('#av-cnt-dims')?.addEventListener('click', () => {
    $('#dimension')?.click();
    $('#av-cnt-dims')?.classList.toggle('active', Boolean(typeof dimensionsOn !== 'undefined' && dimensionsOn));
  });
  $('#av-cexp-slider')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    const lbl = $('#av-val-cexp'); if (lbl) lbl.textContent = `${v}%`;
    const legacy = $('#assemblySlider'); if (legacy) { legacy.value = String(v); legacy.dispatchEvent(new Event('input')); }
    if (!exploded) { setExploded(true); expBtn?.classList.add('active'); $('#av-cnt-explode')?.classList.add('active'); }
  });
  $$('[data-av-div]').forEach(b => b.addEventListener('click', () => {
    const i = Number(b.dataset.avDiv);
    if (mascotFocusMode) leaveMascotFocusFlag();
    if (typeof select === 'function') select(i);
    if (typeof focusItem === 'function' && worlds[i]) focusItem(environment.visible ? worlds[i] : model, i, data[i].name);
    $$('[data-av-div]').forEach(x => x.classList.toggle('active', x === b));
  }));
  $$('[data-av-drw]').forEach(b => b.addEventListener('click', () => {
    const i = Number(b.dataset.avDrw);
    if (!environment.visible && typeof toggleMainDrawer === 'function') toggleMainDrawer(i);
    else {
      const btn = $(`[data-drawer="${i}"]`);
      if (btn) btn.click();
      else if (typeof drawers !== 'undefined' && drawers[i]) drawers[i].open = !drawers[i].open;
    }
  }));
  $('#av-drw-all')?.addEventListener('click', () => {
    const btn = $('#allDrawers') || $('.drawer-controls button:last-of-type');
    if (btn) btn.click();
    else if (typeof drawers !== 'undefined') {
      const list = !environment.visible ? mainDocumentDrawers : drawers;
      const anyClosed = list.some(d => !d.open);
      list.forEach(d => { d.open = anyClosed; });
    }
  });
  $('#av-neon-btn')?.addEventListener('click', () => $('#neonToggle')?.click());
  $('#av-disco-btn')?.addEventListener('click', () => $('#discoToggle')?.click());
  function resetEverything() {
    if (typeof clearCounterIsolation === 'function' && isolationRoot) clearCounterIsolation();
    if (typeof dimensionsOn !== 'undefined' && dimensionsOn) { $('#dimension')?.click(); $('#av-cnt-dims')?.classList.remove('active'); }
    if (exploded) setExploded(false);
    $('#av-explode-btn')?.classList.remove('active');
    $('#av-cnt-explode')?.classList.remove('active');
    // Close any open glass & document drawers
    if (typeof drawers !== 'undefined') drawers.forEach(d => { d.open = false; });
    if (typeof mainDocumentDrawers !== 'undefined') mainDocumentDrawers.forEach(d => { d.open = false; });
    // Restore Full Plaza if user was in Counter Only / Cinema
    document.body.classList.remove('cinema');
    if (typeof environment !== 'undefined' && !environment.visible) $('#showroom')?.click();
    $$('[data-av-stage]').forEach(x => x.classList.toggle('active', x.dataset.avStage === 'full'));
    // Exit Mascot Exclusive Focus Mode & close control drawer for clean full-screen live view
    leaveMascotFocusFlag();
    toggleDrawer(false);
    // Reset Mascot completely (60" / 5 ft, idle, spin ON, 3000K warm white, all pulled sheets back)
    owlMascot.resetAll();
    owlMascot.setSpinSpeed(0.52);
    doResetPulls();
    setGrabMode(false);
    propCard?.classList.remove('open');
    activeSpec = null;
    renderMascotToCounterTablet(owlMascot.getMascotSummary());
    userRedGlow = 1.15;
    if (sizeSlider) sizeSlider.value = String(DEFAULT_SIZE_IN);
    if (valSize) valSize.textContent = '60" (5 ft) · 1524 mm';
    if (mexpSlider) mexpSlider.value = '0';
    if (valMexp) valMexp.textContent = '0%';
    if (rglowSlider) rglowSlider.value = '115';
    if (valRglow) valRglow.textContent = '115%';
    if (speedSlider) speedSlider.value = '50';
    if (valSpeed) valSpeed.textContent = '0.50×';
    const cexpSl = $('#av-cexp-slider'); if (cexpSl) cexpSl.value = '100';
    const cexpVal = $('#av-val-cexp'); if (cexpVal) cexpVal.textContent = '100%';
    spinBtn?.classList.add('active');
    $$('#av-halo-grid .av-chip').forEach(x => x.classList.toggle('active', x.dataset.halo === 'warm'));
    const wt = $('#av-walk-toggle'); if (wt) { wt.classList.add('active'); wt.textContent = '🦶 Walk: ON'; }
    // Reset natural sky to Live Clock & 100% exposure
    expMult = 1.0;
    const exSl = $('#av-exp-slider'); if (exSl) exSl.value = '100';
    const exVal = $('#av-val-exp'); if (exVal) exVal.textContent = '100%';
    setTimeMode('live');
    // Smooth wider pullback camera reset WITH continuous live orbit + continuous mascot spin!
    lastManualAt = 0;
    goCam('hero', { keepOrbit: true, widePullback: true });
    if (moodIco) moodIco.textContent = '🦉';
    if (moodTxt) moodTxt.innerHTML = '<b>Live Showcase</b> · Orbiting &amp; Spinning — Tap Floating Mascot to Inspect';
    onFX('word', 'Full Live View ↺', '#fde68a', 1);
  }
  $('#av-dock-reset')?.addEventListener('click', resetEverything);
  $('#av-reset-btn')?.addEventListener('click', resetEverything);
  backBtn?.addEventListener('click', resetEverything);
  window.__avExitMascotFocus = resetEverything;
  window.__avResetShowcase = resetEverything;

  // Add Owl Mascot + Clear Neon Core rows to Counter's Dimension Schedule
  const schedTable = $('.dimension-schedule table tbody') || $('.dimension-schedule table');
  if (schedTable) {
    const r1 = document.createElement('tr');
    r1.innerHTML = '<td>Floating 60&quot; (5 ft) Owl Mascot (Double-Sided)</td><td>992 × 36 × 1524 mm</td><td>F+B 8mm Black + 12mm Proud Clear 3000K Neon (+9.8mm) + 3mm ACP/Gold/Opal</td>';
    const r2 = document.createElement('tr');
    r2.innerHTML = '<td>Levitating Motorized Turntable (TT-1065)</td><td>Ø1065 × 92 mm</td><td>+4920 mm Z (outside inner circle) · Hovers +305 mm (1.0 ft) above floor</td>';
    schedTable.appendChild(r1); schedTable.appendChild(r2);
  }

  // Expose live sky diagnostic helper
  window.artvisionSky = {
    getHour: () => currentHour,
    getMode: () => skyTimeMode,
    setHour: (h) => setTimeMode('manual', h),
    setLive: () => setTimeMode('live'),
    toggleCycle: () => setTimeMode(skyTimeMode === 'cycle' ? 'live' : 'cycle'),
  };

  resize();
})();
