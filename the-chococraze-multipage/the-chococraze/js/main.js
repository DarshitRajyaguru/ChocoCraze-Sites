(() => {
  "use strict";
  const $ = (s, c=document) => c.querySelector(s);
  const $$ = (s, c=document) => [...c.querySelectorAll(s)];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const loader = $(".loader");
  document.body.classList.add("loading");

  function initThree() {
    const canvas = $("#choco-canvas");
    if (!canvas || !window.THREE) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, .1, 100);
    camera.position.set(0, 0, 9);
    const renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:!reduced, powerPreference:"low-power"});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.setClearColor(0x000000, 0);
    const group = new THREE.Group();
    scene.add(group);
    const chocolate = new THREE.MeshPhysicalMaterial({color:0x4a2114, roughness:.23, metalness:.03, clearcoat:1, clearcoatRoughness:.14});
    const chocolateLight = new THREE.MeshPhysicalMaterial({color:0x7b3d20, roughness:.28, clearcoat:.8});
    const gold = new THREE.MeshStandardMaterial({color:0xd8b77c, metalness:.72, roughness:.25});
    const bar = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.65, .38), chocolate);
    bar.add(base);
    for(let x=-1;x<=1;x++) for(let y=-1;y<=1;y++){
      const piece = new THREE.Mesh(new THREE.BoxGeometry(.91,.48,.17), chocolateLight);
      piece.position.set(x*.96,y*.52,.26);
      bar.add(piece);
    }
    bar.rotation.set(-.24,.35,-.18);
    group.add(bar);
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(.74,48,32), chocolateLight);
    sphere.position.set(1.75,-.95,.2); sphere.scale.set(1,.86,.8); group.add(sphere);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.55,.012,8,120), gold);
    ring.rotation.set(.8,.2,.45); ring.position.z=-.9; group.add(ring);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.9,.008,8,120), chocolateLight);
    ring2.rotation.set(1.1,.8,-.25); ring2.position.z=-1.3; group.add(ring2);
    const particles = new THREE.Group();
    for(let i=0;i<34;i++){
      const p = new THREE.Mesh(new THREE.IcosahedronGeometry(.025+Math.random()*.045,1), i%4===0?gold:chocolateLight);
      const a=Math.random()*Math.PI*2, r=2.1+Math.random()*1.6;
      p.position.set(Math.cos(a)*r,Math.sin(a)*r,(Math.random()-.5)*2);
      particles.add(p);
    }
    group.add(particles);
    scene.add(new THREE.HemisphereLight(0xffe5c4,0x21100a,2.0));
    const key = new THREE.DirectionalLight(0xffd9aa,3.2); key.position.set(3,4,6); scene.add(key);
    const fill = new THREE.PointLight(0x9a4e28,35,14); fill.position.set(-4,-2,4); scene.add(fill);
    let w=0,h=0,raf=0,visible=true;
    const resize=()=>{const r=canvas.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};
    resize(); window.addEventListener("resize",resize,{passive:true});
    const pointer={x:0,y:0,tx:0,ty:0};
    window.addEventListener("pointermove",e=>{pointer.tx=(e.clientX/innerWidth-.5)*.45;pointer.ty=(e.clientY/innerHeight-.5)*.35},{passive:true});
    const clock=new THREE.Clock();
    const render=()=>{if(!visible)return;const t=clock.getElapsedTime();pointer.x+=(pointer.tx-pointer.x)*.035;pointer.y+=(pointer.ty-pointer.y)*.035;group.rotation.y=pointer.x+Math.sin(t*.22)*.06;group.rotation.x=pointer.y;bar.rotation.z=-.18+Math.sin(t*.45)*.045;sphere.position.y=-.95+Math.sin(t*.7)*.07;particles.rotation.z=t*.035;renderer.render(scene,camera);raf=requestAnimationFrame(render)};
    const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible&&!raf)render();else if(!visible&&raf){cancelAnimationFrame(raf);raf=0}},{threshold:.05});
    observer.observe(canvas);render();
    document.addEventListener("visibilitychange",()=>{if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0}else if(!document.hidden&&visible&&!raf)render()});
  }

  function initMotion(){
    if(!window.gsap || reduced){$$(".reveal").forEach(el=>el.style.opacity=1);return}
    gsap.registerPlugin(ScrollTrigger);
    if(window.Lenis){
      const lenis=new Lenis({lerp:.085,smoothWheel:true});
      lenis.on("scroll",ScrollTrigger.update);
      gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
    }
    const intro=gsap.timeline({defaults:{ease:"power3.out"}});
    intro.from(".hero .eyebrow",{y:20,opacity:0,duration:.7})
      .from(".hero-title span",{yPercent:110,opacity:0,stagger:.12,duration:1,clipPath:"inset(0 0 100% 0)"}, "-=.35")
      .from(".hero-title em",{x:-45,opacity:0,duration:1}, "-=.65")
      .from(".hero-sub,.hero-actions",{y:20,opacity:0,stagger:.15,duration:.7},"-=.55")
      .from(".hero-stamp",{scale:0,rotation:-35,duration:.8,ease:"back.out(1.7)"},"-=.4");
    $$(".reveal").forEach(el=>{
      if(el.closest(".hero"))return;
      gsap.fromTo(el,{y:35,opacity:0},{y:0,opacity:1,duration:.85,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 88%",once:true}});
    });
    $$(".product-card").forEach((card,i)=>{
      gsap.fromTo(card,{y:65,opacity:0},{y:0,opacity:1,duration:.9,delay:i*.08,ease:"power3.out",scrollTrigger:{trigger:card,start:"top 88%",once:true}});
    });
    gsap.to(".intro-photo img",{yPercent:-9,ease:"none",scrollTrigger:{trigger:".intro-photo",start:"top bottom",end:"bottom top",scrub:1}});
    gsap.to(".manifesto-image img",{yPercent:7,ease:"none",scrollTrigger:{trigger:".manifesto-image",start:"top bottom",end:"bottom top",scrub:1}});
    gsap.to(".quote-decoration",{rotation:8,x:-40,ease:"none",scrollTrigger:{trigger:".quote-section",start:"top bottom",end:"bottom top",scrub:1}});
    gsap.from(".craft-point",{x:30,opacity:0,stagger:.13,duration:.7,scrollTrigger:{trigger:".craft-points",start:"top 82%"}});
    gsap.from(".partner-item",{x:30,opacity:0,stagger:.12,duration:.7,scrollTrigger:{trigger:".partner-list",start:"top 80%"}});
  }

  function initInteractions(){
    const toggle=$(".menu-toggle"), menu=$(".mobile-menu");
    toggle.addEventListener("click",()=>{const open=menu.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));document.body.style.overflow=open?"hidden":""});
    $$(".mobile-menu a").forEach(a=>a.addEventListener("click",()=>{menu.classList.remove("open");toggle.setAttribute("aria-expanded","false");document.body.style.overflow=""}));
    if(matchMedia("(pointer:fine)").matches){
      const cursor=$(".cursor");window.addEventListener("pointermove",e=>{cursor.style.left=e.clientX+"px";cursor.style.top=e.clientY+"px"},{passive:true});
      $$("a,button").forEach(el=>{el.addEventListener("mouseenter",()=>cursor.classList.add("active"));el.addEventListener("mouseleave",()=>cursor.classList.remove("active"))});
      $$(".magnetic").forEach(el=>{el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect();const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;el.style.transform=`translate(${x*.12}px,${y*.18}px)`});el.addEventListener("mouseleave",()=>el.style.transform="")});
    }
    $$(".product-card").forEach(card=>card.querySelector(".product-image").addEventListener("click",()=>{const toast=$(".toast");toast.textContent="Great taste. Choose Zomato or WhatsApp below to order.";toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2600)}));
    // Tactile click feedback on the whole experience.
    document.addEventListener("pointerdown",e=>{if(reduced||e.pointerType==="touch")return;const dot=document.createElement("span");dot.className="click-ripple";dot.style.left=e.clientX+"px";dot.style.top=e.clientY+"px";document.body.appendChild(dot);dot.addEventListener("animationend",()=>dot.remove(),{once:true});});
    // Subtle pointer tilt for image-led cards.
    $$(".menu-card,.product-card").forEach(card=>{card.addEventListener("pointermove",e=>{if(!matchMedia("(pointer:fine)").matches)return;const r=card.getBoundingClientRect();const rx=((e.clientY-r.top)/r.height-.5)*-3;const ry=((e.clientX-r.left)/r.width-.5)*3;card.style.transform=`perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`});card.addEventListener("pointerleave",()=>card.style.transform="")});
    $$(".desktop-nav a,.mobile-menu a,.brand,.back-top").forEach(a=>a.addEventListener("click",()=>{if(window.gsap)gsap.to(window,{duration:.01})}));
  }

  function start(){
    initThree();initMotion();initInteractions();
    const finish=()=>{if(window.gsap){gsap.to(loader,{yPercent:-105,duration:1,ease:"power4.inOut",onComplete:()=>{loader.remove();document.body.classList.remove("loading")}})}else{loader.remove();document.body.classList.remove("loading")}};
    setTimeout(finish,Math.min(1600,Math.max(500,document.readyState==="complete"?700:1100)));
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();