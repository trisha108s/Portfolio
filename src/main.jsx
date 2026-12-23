import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, ArrowDown, Github, Linkedin, Mail, Phone, MapPin, Menu, X, Code2, BrainCircuit, Database, Award, GraduationCap, Sparkles } from "lucide-react";
import "./style.css";

const skills = [
  ["Python", Code2, "Programming"],
  ["C Language", Code2, "Programming"],
  ["Machine Learning", BrainCircuit, "AI / ML"],
  ["Deep Learning", Sparkles, "AI / ML"],
  ["SQL", Database, "Database"]
];

const projects = [
  {n:"01", title:"AI PDF Chatbot", type:"Generative AI · NLP", desc:"A chatbot designed to answer questions from PDF documents using semantic search and language models.", tags:["Python","NLP","Sentence Transformers","FAISS"]},
  {n:"02", title:"Quantum Machine Learning Classifier", type:"Quantum ML · Classification", desc:"An exploratory machine learning project applying quantum computing concepts to supervised classification and prediction tasks.", tags:["Python","Quantum ML","Classification"]},
  {n:"03", title:"Lung Cancer Detection using CNN", type:"Deep Learning · Computer Vision", desc:"A convolutional neural network project designed to identify patterns in medical images for lung cancer detection.", tags:["CNN","Deep Learning","Python"]},
  {n:"04", title:"Salary Analysis using Data Science", type:"Data Science · Analytics", desc:"Analysis of salary data to identify trends, create visualizations and explore salary prediction.", tags:["Python","Pandas","Data Analysis"]}
];

const education = [
  ["2023 – 2027","B.Tech in Computer Science and Engineering","Alliance College of Engineering and Design, Bengaluru","CGPA: 8.0"],
  ["2021 – 2023","Class 12","Sri Vijaya PU College, Karnataka","89.6%"],
  ["2020 – 2021","Class 10","Sri Venu Vidya Samasthe, Karnataka","97%"]
];

const certifications = [
  "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
  "Microsoft Certified Azure AI Fundamentals",
  "Artificial Intelligence Fundamentals – IBM",
  "Introduction to Machine Learning",
  "Decoding Large Language Models – Coursera"
];

function App() {
  const [open, setOpen] = useState(false);
  const nav = [["About","#about"],["Skills","#skills"],["Projects","#projects"],["Education","#education"],["Contact","#contact"]];
  return <div className="site">
    <header className="navbar">
      <a className="logo" href="#home">TS<span>.</span></a>
      <button className="menu" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
      <nav className={open?"nav active":"nav"}>{nav.map(([t,h])=><a key={t} href={h} onClick={()=>setOpen(false)}>{t}</a>)}<a className="nav-cta" href="#contact" onClick={()=>setOpen(false)}>Let's talk <ArrowUpRight size={15}/></a></nav>
    </header>

    <main>
      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><i/> AVAILABLE FOR OPPORTUNITIES</div>
          <p className="hello">Hello, I'm</p>
          <h1>Trisha <span>S.</span></h1>
          <h2>AI/ML Engineer <em>in the making.</em></h2>
          <p className="intro">I enjoy turning ideas into intelligent solutions through machine learning, deep learning and thoughtful experimentation.</p>
          <div className="actions">
            <a className="btn primary" href="#projects">Explore my work <ArrowUpRight size={16}/></a>
            <a className="btn secondary" href="#contact">Get in touch <ArrowDown size={16}/></a>
          </div>
          <div className="actions cv-actions">
            <a className="btn cv" href="/Trisha_S_Resume.pdf" target="_blank" rel="noreferrer">View CV <ArrowUpRight size={16}/></a>
            <a className="btn cv-download" href="/Trisha_S_Resume.pdf" download="Trisha_S_Resume.pdf">Download CV <ArrowDown size={16}/></a>
          </div>
          <div className="social"><a href="https://github.com/trisha108s" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><a href="https://www.linkedin.com/in/trisha-s-b92467337/" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><span><MapPin size={15}/> Bengaluru, India</span></div>
        </div>
        <div className="hero-visual">
          <div className="portrait"><img src="/My_photo.jpeg" alt="Trisha S profile"/></div>
          <div className="photo-label"><Sparkles size={19}/><div><b>Curious mind.</b><small>Building with AI</small></div></div>
        </div>
        <a className="scroll" href="#about">SCROLL TO DISCOVER</a>
      </section>

      <section className="section wrap" id="about">
        <div className="kicker">01 / ABOUT ME</div>
        <div className="split"><h2 className="heading">Curiosity is where<br/><em>innovation begins.</em></h2><div className="body-copy"><p>I'm a Computer Science and Engineering student with a strong interest in Artificial Intelligence and Machine Learning.</p><p>My interests include Generative AI, Computer Vision, Machine Learning and Data Science. I enjoy exploring emerging technologies and developing solutions to real-world problems.</p><div className="note">✳ Currently exploring AI and Quantum Machine Learning.</div></div></div>
        <div className="stats"><div><b>04+</b><small>PROJECTS</small></div><div><b>05</b><small>CERTIFICATIONS</small></div><div><b>2027</b><small>GRADUATION</small></div></div>
      </section>

      <section className="section skills-section" id="skills"><div className="wrap">
        <div className="kicker">02 / MY SKILLS</div><div className="split intro-row"><h2 className="heading">My technical<br/><em>toolkit.</em></h2><p className="muted">A focused set of programming languages and technical skills used to develop intelligent applications.</p></div>
        <div className="skills">{skills.map(([name,Icon,cat],i)=><article className="skill" key={name}><div><Icon size={22}/><small>0{i+1}</small></div><b>{name}</b><span>{cat}</span></article>)}</div>
      </div></section>

      <section className="section wrap" id="projects"><div className="kicker">03 / SELECTED WORK</div><div className="split intro-row"><h2 className="heading">Ideas turned into<br/><em>projects.</em></h2><p className="muted">A selection of projects exploring artificial intelligence, machine learning and data-driven problem solving.</p></div>
        <div className="project-list">{projects.map(p=><article className="project" key={p.n}><span className="number">{p.n}</span><div><small>{p.type}</small><h3>{p.title}</h3><p>{p.desc}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div><ArrowUpRight className="project-icon"/></article>)}</div>
      </section>

      <section className="section wrap" id="education"><div className="kicker">04 / MY JOURNEY</div><div className="split intro-row"><h2 className="heading">Education and<br/><em>achievements.</em></h2><p className="muted">My academic journey and certifications that continue to develop my technical knowledge.</p></div>
        <div className="journey"><div><h3><GraduationCap/> Education</h3>{education.map((e,i)=><div className="edu" key={e[0]}><small>{e[0]}</small><h4>{e[1]}</h4><p>{e[2]}</p><b>{e[3]}</b></div>)}</div>
        <div className="certs"><h3><Award/> Certifications</h3>{certifications.map((c,i)=><div className="cert" key={c}><span>0{i+1}</span><p>{c}</p><ArrowUpRight size={15}/></div>)}</div></div>
      </section>

      <section className="section wrap contact-section" id="contact"><div className="kicker">05 / GET IN TOUCH</div><div className="contact-card"><h2>Have an idea?<br/><em>Let's build it.</em></h2><p>I'm always open to connecting, collaborating and exploring new opportunities.</p><a className="btn primary mail-btn" href="mailto:strisha1024trisha@gmail.com">Send me an email <ArrowUpRight size={17}/></a><div className="contact-details"><a href="mailto:strisha1024trisha@gmail.com"><Mail/> strisha1024trisha@gmail.com</a><a href="tel:+9190363535381"><Phone/> +91 90363535381</a><span><MapPin/> Bengaluru, India</span></div></div></section>
    </main>
    <footer className="footer wrap"><a className="logo" href="#home">TS<span>.</span></a><p>Designed and developed by Trisha S.</p><div><a href="https://github.com/trisha108s" target="_blank" rel="noreferrer"><Github/></a><a href="https://www.linkedin.com/in/trisha-s-b92467337/" target="_blank" rel="noreferrer"><Linkedin/></a></div><small>© {new Date().getFullYear()} TRISHA S</small></footer>
  </div>;
}
createRoot(document.getElementById("root")).render(<App/>);
