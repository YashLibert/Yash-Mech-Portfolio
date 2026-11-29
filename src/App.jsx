import { motion } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Certifications from "./components/Certifications.jsx";
import Contact from "./components/Contact.jsx";

export default function App(){
  return <motion.div className="site-shell min-h-screen" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.7}}>
    <Navbar/>
    <main><Hero/><About/><Projects/><Skills/><Certifications/><Contact/></main>
    <footer className="site-footer"><a href="#top">YK<span>.</span></a><span>Mechanical engineering | Simulation | Intelligent systems</span><span>Copyright &copy; {new Date().getFullYear()}</span></footer>
  </motion.div>;
}
