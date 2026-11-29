import { motion } from "framer-motion";
import skills from "../data/skills.js";
import "../styles/Skills.css";

export default function Skills(){return <section id="skills" className="skills"><div className="section-wrap"><motion.header className="section-heading" initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><span className="section-kicker">TOOLS OF THE TRADE</span><h2>My engineering toolkit</h2><p>A practical mix of physical modelling, simulation, and computation.</p></motion.header><div className="skills-grid">{skills.map((group,i)=><motion.article className="skills-group" key={group.number} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className="skill-index">{group.number}<span> / 04</span></div><h3>{group.category}</h3><p>{group.note}</p><ul>{group.items.map(skill=><li key={skill}>{skill}</li>)}</ul></motion.article>)}</div></div></section>}
