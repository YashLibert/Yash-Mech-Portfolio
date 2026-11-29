import { motion } from "framer-motion";
import certifications from "../data/certifications.js";
import "../styles/Certifications.css";

const certificateUrls=import.meta.glob("../assets/{Intro to Ansys Fluent,FEM,SOLIDWORKS Additive Manufacturing Associate,SOLIDWORKS Design Associate,SOLIDWORKS Electrical Design Associate,SOLIDWORKS Simulation Associate,SOLIDWORKS Sustainability Associate,Programming In Python}.{png,jpg,jpeg,webp,avif}",{eager:true,query:"?url",import:"default"});
const filenameKey=path=>path.split("/").pop().replace(/\.[^.]+$/ ,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
const certificateImages=Object.fromEntries(Object.entries(certificateUrls).map(([path,url])=>[filenameKey(path),url]));

function CertificateCard({certificate,index}){
  const image=certificateImages[certificate.key];
  const initials=certificate.issuer==="Dassault Syst\u00e8mes"?"3DS":certificate.issuer.slice(0,4).toUpperCase();
  return <motion.article className="certification-card" initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.45,delay:(index%3)*.07}}>
    <div className={`certificate-preview ${image?"has-certificate-image":""}`}>
      {image?<img src={image} alt={`${certificate.name} certificate`} loading="lazy"/>:<div className="certificate-placeholder" aria-label="Certificate image placeholder"><span className="certificate-seal">{initials}</span><span className="certificate-placeholder-label">CERTIFICATE</span></div>}
      <span className="certificate-index">{String(index+1).padStart(2,"0")}</span>
    </div>
    <div className="certification-copy">
      <span className="certification-issuer">{certificate.issuer}</span>
      <h3>{certificate.name}</h3>
      <span className="certification-learned">SKILLS LEARNED</span>
      <ul className="certification-skills">{certificate.skills.map(skill=><li key={skill}>{skill}</li>)}</ul>
    </div>
  </motion.article>;
}

export default function Certifications(){
  return <section id="certifications" className="certifications"><div className="section-wrap">
    <motion.header className="section-heading" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}}>
      <span className="section-kicker">CREDENTIALS AND CONTINUED LEARNING</span>
      <h2>Certifications</h2>
      <p>Coursework and credentials across CFD, finite element analysis, SOLIDWORKS, Python, and unmanned aerial systems.</p>
    </motion.header>
    <div className="certification-grid" role="list" aria-label="Certifications and related skills">
      {certifications.map((certificate,index)=><CertificateCard certificate={certificate} index={index} key={certificate.key}/>) }
    </div>
  </div></section>;
}
