import { motion, useReducedMotion } from "framer-motion";
import projects from "../data/projects.js";
import "../styles/Projects.css";

const projectAssetUrls=import.meta.glob("../assets/{naca-0012,milling-machine-health,cd-nozzle,four-cylinder-engine,abb-irb-120}.{png,jpg,jpeg,webp,avif}",{eager:true,query:"?url",import:"default"});
const projectImages=Object.fromEntries(Object.entries(projectAssetUrls).map(([path,url])=>[path.split("/").pop().replace(/\.[^.]+$/,""),url]));

function ProjectArt({type,title,image}){
  const reduceMotion=useReducedMotion();
  return <div className={`project-art art-${type} ${image?"has-photo":""}`}>
    <span className="art-grid" aria-hidden="true"/>
    <span className="art-coordinate" aria-hidden="true">SIM / {type.toUpperCase()}</span>
    {image&&<>
      <motion.div className="project-photo-reveal" initial={reduceMotion?false:{clipPath:"ellipse(12% 12% at 50% 50%)",filter:"blur(14px)",opacity:.35,scale:1.06}} whileInView={{clipPath:"ellipse(92% 96% at 50% 50%)",filter:"blur(0px)",opacity:1,scale:1}} viewport={{once:true}} transition={reduceMotion?{duration:0}:{duration:1.5,delay:.18,ease:[.16,1,.3,1]}}>
        <img src={image} alt={`${title} project preview`} className="project-photo" loading="lazy"/>
      </motion.div>
      {!reduceMotion&&<div className="project-smoke" aria-hidden="true">
        <motion.i className="smoke-cloud smoke-cloud-one" initial={{opacity:0,scale:.65,x:-18,y:12}} whileInView={{opacity:[0,.68,0],scale:[.65,1.2,1.55],x:[-18,2,26],y:[12,0,-16]}} viewport={{once:true}} transition={{duration:2.3,delay:.12,ease:"easeOut"}}/>
        <motion.i className="smoke-cloud smoke-cloud-two" initial={{opacity:0,scale:.5,x:20,y:-8}} whileInView={{opacity:[0,.55,0],scale:[.5,1.15,1.5],x:[20,-4,-30],y:[-8,2,18]}} viewport={{once:true}} transition={{duration:2.7,delay:.3,ease:"easeOut"}}/>
        <motion.i className="smoke-cloud smoke-cloud-three" initial={{opacity:0,scale:.6,y:18}} whileInView={{opacity:[0,.42,0],scale:[.6,1.2,1.65],y:[18,-4,-28]}} viewport={{once:true}} transition={{duration:2.5,delay:.22,ease:"easeOut"}}/>
      </div>}
    </>}
    {!image&&type==="airfoil"&&<svg aria-hidden="true" viewBox="0 0 520 250"><g className="art-flow">{[0,1,2,3,4].map(i=><path key={i} d={`M0 ${48+i*36} C100 ${24+i*35},160 ${44+i*30},222 120 S365 ${190-i*30},520 ${56+i*34}`}/>)}</g><path className="art-shape" d="M135 125 C215 68 315 75 391 104 C305 101 224 118 135 125Z"/><circle cx="135" cy="125" r="4"/></svg>}
    {!image&&type==="nozzle"&&<svg aria-hidden="true" viewBox="0 0 520 250"><path className="art-ghost" d="M25 65H177L268 112L455 54M25 185H177L268 138L455 196"/><path className="art-shape" d="M25 65H177L268 112L455 54M25 185H177L268 138L455 196"/><path className="art-flow" d="M35 125H470M90 115l14 10-14 10m100-20 14 10-14 10m105-20 14 10-14 10m100-20 14 10-14 10"/><text x="160" y="52">INLET</text><text x="252" y="103">THROAT</text><text x="423" y="43">EXIT</text></svg>}
    {!image&&type==="robot"&&<svg aria-hidden="true" viewBox="0 0 520 250"><g className="robot-lines"><path d="M182 198h126l-18-22 23-37-29-30 26-31-38-29-14 39 21 22-20 28 18 28-24 21M225 194l-25 24m78-20 22 20"/><circle cx="252" cy="61" r="11"/><circle cx="284" cy="109" r="9"/><circle cx="260" cy="141" r="9"/><path className="robot-dash" d="M252 61L372 35l64 66"/></g><circle className="robot-target" cx="436" cy="101" r="7"/><path className="robot-dash" d="M436 86v30m-15-15h30"/></svg>}
    {!image&&type==="engine"&&<svg aria-hidden="true" viewBox="0 0 520 250"><g className="engine-lines"><path d="M105 73h265v95H105zM126 62v-16h43v27m35-11V46h43v27m35-11V46h43v27m-203 95v25h42v-25m39 0v25h42v-25m39 0v25h42v-25m-185-50 116 18 76-18"/><circle cx="341" cy="128" r="27"/><circle cx="341" cy="128" r="7"/><path d="M341 128l-87 41m85-40 8-67"/></g><circle className="orbit" cx="341" cy="128" r="45"/></svg>}
    {!image&&type==="signal"&&<svg aria-hidden="true" viewBox="0 0 520 250"><path className="signal-grid" d="M30 35v180m70-180v180m70-180v180m70-180v180m70-180v180m70-180v180m70-180v180M30 55h430M30 105h430M30 155h430M30 205h430"/><path className="signal-line" d="M30 158h44l17-8 15 14 16-8 18-1 15-3 11 5 12-4 18-2 9 6 15-6 16 1 14-3 10 5 12-4 14-2 12 4 13-4 10-1 18 2 15-3 13 4 17-1 15-6 20 1 16-3 20 2 20-2"/><path className="signal-mark" d="M183 49v157m1-157h129v39H184z"/><text x="197" y="73">ANOMALY</text></svg>}
  </div>;
}

export default function Projects(){
  return <section id="projects" className="projects"><div className="section-wrap">
    <motion.header className="section-heading" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}}><span className="section-kicker">SELECTED ENGINEERING WORK / 2023-26</span><h2>Built to investigate.<br/><em>Made to move.</em></h2><p>Five projects exploring flow, force, motion, and intelligent systems.</p></motion.header>
    <div className="project-list" role="list" aria-label="Engineering projects">{projects.map((project,index)=><motion.article className="project-card" role="listitem" key={project.number} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.16}} transition={{duration:.55,delay:index*.05}}>
      <div className="project-art-wrap"><ProjectArt type={project.art} title={project.title} image={projectImages[project.imageKey]}/><span className="project-number">{project.number}<small> / 05</small></span><span className="project-metric">{project.metric}</span></div>
      <div className="project-copy"><span className="project-category">{project.category}</span><h3>{project.title}</h3><h4>{project.subtitle}</h4><p className="project-description">{project.description}</p><ul className="project-points">{project.points.map(point=><li key={point}>{point}</li>)}</ul><div className="project-tools">{project.tools.map(tool=><span key={tool}>{tool}</span>)}</div></div>
    </motion.article>)}</div>
  </div></section>;
}
