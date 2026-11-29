import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";
import profile from "../assets/profile_img.png";
import "../styles/Hero.css";

function PortraitScene(){
  const mount=useRef(null);
  const reduceMotion=useReducedMotion();
  useEffect(()=>{
    const host=mount.current;
    if(!host)return;
    const css=(name,fallback)=>getComputedStyle(document.documentElement).getPropertyValue(name).trim()||fallback;
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(36,1,.1,30);
    camera.position.z=5.8;
    const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:"low-power"});
    renderer.setClearColor(0x000000,0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));
    host.appendChild(renderer.domElement);

    const count=240;
    const particlePositions=new Float32Array(count*3);
    const particleSizes=new Float32Array(count);
    const particleSeeds=new Float32Array(count);
    for(let index=0;index<count;index++){
      const angle=Math.random()*Math.PI*2;
      const radius=1.35+Math.random()*1.2;
      particlePositions[index*3]=Math.cos(angle)*radius;
      particlePositions[index*3+1]=Math.sin(angle)*radius*1.12+.12;
      particlePositions[index*3+2]=(Math.random()-.5)*1.35;
      particleSizes[index]=16+Math.random()*38;
      particleSeeds[index]=Math.random();
    }
    const particleGeometry=new THREE.BufferGeometry();
    particleGeometry.setAttribute("position",new THREE.BufferAttribute(particlePositions,3));
    particleGeometry.setAttribute("aSize",new THREE.BufferAttribute(particleSizes,1));
    particleGeometry.setAttribute("aSeed",new THREE.BufferAttribute(particleSeeds,1));
    const particleMaterial=new THREE.ShaderMaterial({
      transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
      uniforms:{uTime:{value:0},uColor:{value:new THREE.Color(css("--accent-hover","#8025e1"))},uReveal:{value:0}},
      vertexShader:`uniform float uTime; uniform float uReveal; attribute float aSize; attribute float aSeed; varying float vAlpha; void main(){vec3 p=position; float drift=uTime*(0.16+aSeed*0.12); p.x+=sin(drift+aSeed*18.0)*0.075; p.y+=cos(drift*0.8+aSeed*21.0)*0.12; vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=aSize*(5.2/-mv.z); vAlpha=(0.055+0.065*(0.5+0.5*sin(drift*2.0+aSeed*30.0)))*smoothstep(0.0,0.8,uReveal);}`,
      fragmentShader:`uniform vec3 uColor; varying float vAlpha; void main(){float radius=length(gl_PointCoord-vec2(0.5)); float cloud=exp(-radius*radius*12.0)*(1.0-smoothstep(0.32,0.5,radius)); gl_FragColor=vec4(uColor,cloud*vAlpha);}`
    });
    const particles=new THREE.Points(particleGeometry,particleMaterial);
    scene.add(particles);

    let frame=0;
    let visible=true;
    let pointerX=0;
    let pointerY=0;
    let width=0;
    let startTime=performance.now();
    const resize=()=>{
      const rect=host.getBoundingClientRect();
      width=rect.width;
      if(!width||!rect.height)return;
      renderer.setSize(width,rect.height,false);
      camera.aspect=width/rect.height;
      camera.position.z=width<440?7:5.8;
      camera.updateProjectionMatrix();
    };
    const onPointerMove=event=>{
      const rect=host.getBoundingClientRect();
      pointerX=((event.clientX-rect.left)/rect.width-.5)*2;
      pointerY=((event.clientY-rect.top)/rect.height-.5)*2;
    };
    const onPointerLeave=()=>{pointerX=0;pointerY=0};
    const sizeObserver=new ResizeObserver(resize);
    sizeObserver.observe(host);
    const visibilityObserver=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)renderFrame()});
    visibilityObserver.observe(host);
    host.parentElement?.addEventListener("pointermove",onPointerMove);
    host.parentElement?.addEventListener("pointerleave",onPointerLeave);
    const themeObserver=new MutationObserver(()=>{
      particleMaterial.uniforms.uColor.value.set(css("--accent-hover","#8025e1"));
    });
    themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
    resize();
    let running=true;
    const renderFrame=()=>{
      if(!running||!visible)return;
      const elapsed=(performance.now()-startTime)/1000;
      const time=elapsed*.36;
      particleMaterial.uniforms.uTime.value=time;
      particleMaterial.uniforms.uReveal.value=reduceMotion?1:Math.min(elapsed/2.1,1);
      if(!reduceMotion){
        particles.rotation.y=time*.12+pointerX*.045;
        particles.rotation.x=Math.sin(time*.8)*.025-pointerY*.035;
        particles.position.y=Math.sin(time)*.018;
      }
      renderer.render(scene,camera);
      if(!reduceMotion)frame=requestAnimationFrame(renderFrame);
    };
    renderFrame();
    return()=>{
      running=false;
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      visibilityObserver.disconnect();
      themeObserver.disconnect();
      host.parentElement?.removeEventListener("pointermove",onPointerMove);
      host.parentElement?.removeEventListener("pointerleave",onPointerLeave);
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  },[reduceMotion]);
  return <div className="portrait-scene" ref={mount} aria-hidden="true"/>;
}

function ProfileCard(){
  const reduceMotion=useReducedMotion();
  return <div className="portrait-stage">
    <PortraitScene/>
    <motion.div className="portrait-card" initial={reduceMotion?false:{opacity:0,scale:.96,y:14}} animate={{opacity:1,scale:1,y:0}} transition={reduceMotion?{duration:0}:{duration:.9,delay:.15,ease:[.16,1,.3,1]}}>
      <motion.div className="portrait-image-wrap" initial={reduceMotion?false:{opacity:0,clipPath:"ellipse(14% 18% at 50% 48%)",filter:"blur(16px)"}} animate={{opacity:1,clipPath:"ellipse(88% 96% at 50% 48%)",filter:"blur(0px)"}} transition={reduceMotion?{duration:0}:{duration:1.7,delay:.25,ease:[.16,1,.3,1]}}><img src={profile} alt="Yash Kulkarni" className="portrait-image"/><span className="portrait-index">YK / 01</span></motion.div>
      <div className="portrait-caption"><span>MECHANICAL ENGINEERING</span><span>CAD / CFD / ROBOTICS</span></div>
    </motion.div>
    <span className="portrait-note portrait-note-top">DESIGN <i/></span>
    <span className="portrait-note portrait-note-bottom"><i/> SIMULATE</span>
  </div>;
}

export default function Hero(){
  return <section className="hero" id="top"><div className="hero-grid section-wrap">
    <motion.div className="hero-copy" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7,ease:"easeOut"}}>
      <div className="hero-status"><span className="status-pip"/> MECHANICAL ENGINEERING | AEROSPACE SYSTEMS</div>
      <p className="hero-pretitle">Designing what moves the world.</p>
      <h1>Yash<br/><span>Kulkarni</span><i>.</i></h1>
      <p className="hero-intro">I bring mechanical systems to life through <strong>CAD, computational simulation,</strong> and <strong>machine learning.</strong> From airflow around an airfoil to motion inside a robot, I like turning engineering questions into things we can see, test, and improve.</p>
      <div className="hero-actions"><a href="#projects" className="button-primary">Explore my work <span>-&gt;</span></a><a href="/resume.pdf" className="button-text" target="_blank" rel="noreferrer">View resume <span>+</span></a></div>
      <div className="hero-meta"><div><span>FOCUS</span><strong>CFD | CAD | ROBOTICS</strong></div><div><span>APPROACH</span><strong>SIMULATE - DESIGN - LEARN</strong></div></div>
    </motion.div>
    <motion.div className="hero-visual" initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} transition={{duration:.85,delay:.15}}><ProfileCard/></motion.div>
    </div><a className="hero-scroll" href="#about"><span>SCROLL TO EXPLORE</span><i/></a></section>;
}
