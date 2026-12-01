import { useEffect, useState } from 'react';

const Arrow = () => <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10M11 6l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const Github = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94A3.86 3.86 0 0 1 6.12 8.6c-.1-.25-.44-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.55 9.55 0 0 1 12 6.61c.85 0 1.71.11 2.51.32 1.91-1.29 2.75-1.02 2.75-1.02.54 1.37.2 2.39.1 2.64a3.86 3.86 0 0 1 1.03 2.68c0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" fill="currentColor"/></svg>;

const projects = [
  { number:'01', name:'Agent Commerce Engine', type:'Agentic commerce system', description:'A LangGraph commerce workflow with deterministic pricing, GST calculations, Razorpay payment handling and a human-approval safety gate.', tags:['Python','FastAPI','LangGraph','Razorpay'], link:'https://github.com/alekya780/agent-commerce-engine', live:'https://agent-commerce-engine.vercel.app', featured:true },
  { number:'02', name:'Krishi Sathi', type:'AI agricultural assistant', description:'A multilingual Streamlit assistant that combines live weather data, crop guidance and OpenAI-powered explanations in English and Telugu.', tags:['Python','Streamlit','OpenAI','Pandas'], link:'https://github.com/alekya780/krishi-sathi' },
  { number:'03', name:'CampusFix', type:'Complaint management platform', description:'An AI-assisted, real-time campus complaint system with authentication, role-based dashboards and operational workflows.', tags:['React','Next.js','Node.js','MongoDB'], link:'https://github.com/alekya780/campusfix-complaint-management', live:'https://campusfix-complaint-management.vercel.app' }
];

const skillGroups = [
  ['AI & LLMs','OpenAI API','LLM Integration','LangGraph','Prompt Engineering','RAG'],
  ['Automation','n8n','Make.com','Workflow design','API orchestration'],
  ['Programming','Python','JavaScript','SQL','REST APIs'],
  ['Backend','FastAPI','Node.js','Express.js'],
  ['Frontend','React','Next.js','Streamlit','HTML','CSS'],
  ['Data & Deployment','MongoDB','Vercel','Render','Git & GitHub']
];

export default function App(){
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); }), {threshold:.12});
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const close = () => setMenu(false);

  return <>
    <header className="nav-wrap">
      <nav className="nav container" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Go to top">AK<span>.</span></a>
        <button className="menu-button" aria-expanded={menu} aria-label="Toggle navigation" onClick={() => setMenu(!menu)}><span/><span/></button>
        <div className={`nav-links ${menu?'open':''}`}>
          <a href="#about" onClick={close}>About</a><a href="#projects" onClick={close}>Projects</a><a href="#skills" onClick={close}>Skills</a><a href="#experience" onClick={close}>Experience</a>
          <a className="nav-contact" href="#contact" onClick={close}>Let&apos;s talk <Arrow/></a>
        </div>
      </nav>
    </header>

    <main id="top">
      <section className="hero container">
        <div className="hero-copy reveal">
          <p className="eyebrow"><span/> Available for opportunities</p>
          <h1>Alekya<br/>Kandavalli</h1>
          <p className="role">AI Engineer</p>
          <p className="intro">I build intelligent systems, scalable backend services and thoughtful automation that solve real-world problems.</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">View projects <Arrow/></a>
          </div>
        </div>
        <div className="hero-visual reveal" aria-label="AI engineering code preview">
          <div className="code-window">
            <div className="window-bar"><div><span/><span/><span/></div><small>ai_agent.py</small></div>
            <div className="code-body">
              <div><b>01</b><code><em>class</em> AIAgent:</code></div>
              <div><b>02</b><code>  <em>def</em> <strong>reason</strong>(task):</code></div>
              <div><b>03</b><code>    plan = build_workflow(task)</code></div>
              <div><b>04</b><code>    context = retrieve_context(plan)</code></div>
              <div><b>05</b><code>    <em>return</em> execute(context)</code></div>
            </div>
            <div className="status-row"><span><i/> Agent workflow ready</span><small>FastAPI · LangGraph</small></div>
          </div>
          <div className="floating-chip chip-python">Py</div>
          <div className="floating-chip chip-ai">AI</div>
        </div>
      </section>

      <section className="about container section reveal" id="about">
        <p className="section-label">01 / About</p>
        <div className="about-grid"><h2>Engineering intelligence into useful systems.</h2><div><p>I&apos;m a Computer Science undergraduate and AI Engineer focused on LLM applications, agentic workflows and backend development.</p><p>I enjoy turning complex requirements into reliable software—from API-driven AI tools and commerce workflows to automation systems and full-stack applications.</p></div></div>
      </section>

      <section className="section container" id="projects">
        <div className="section-heading reveal"><div><p className="section-label">02 / Selected work</p><h2>Featured projects</h2></div><a href="https://github.com/alekya780" target="_blank" rel="noreferrer">GitHub <Arrow/></a></div>
        <div className="project-grid">
          {projects.map(project => <article className={`project-card ${project.featured?'featured':''} reveal`} key={project.name}>
            <div className="project-top"><span>{project.number}</span><div><a href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.name} repository`}><Github/></a>{project.live&&<a className="external" href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live demo`}><Arrow/></a>}</div></div>
            <div className="project-body"><p>{project.type}</p><h3>{project.name}</h3><p className="project-desc">{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
          </article>)}
        </div>
      </section>

      <section className="section container" id="skills">
        <div className="section-heading reveal"><div><p className="section-label">03 / Capabilities</p><h2>Technical skills</h2></div></div>
        <div className="skills-grid">{skillGroups.map((group,i) => <div className="skill-card reveal" key={group[0]}><span>0{i+1}</span><h3>{group[0]}</h3><ul>{group.slice(1).map(skill => <li key={skill}>{skill}</li>)}</ul></div>)}</div>
        <div className="automation-card reveal"><div><span className="status-dot"/>Workflow automation</div><h3>n8n & Make.com</h3><p>Exploring API orchestration and no-code/low-code workflows. Specific implementations can be added once project details are ready to publish.</p></div>
      </section>

      <section className="section container" id="experience">
        <p className="section-label reveal">04 / Journey</p>
        <div className="timeline">
          <article className="timeline-row reveal"><p>May 2026</p><div><h3>Web Development Project Intern</h3><p>InAmigos Foundation</p></div><span>Internship</span></article>
          <article className="timeline-row reveal"><p>2025</p><div><h3>Gen AI Buildathon</h3><p>Participated in a generative AI buildathon</p></div><span>Buildathon</span></article>
          <article className="timeline-row reveal"><p>2025</p><div><h3>BITS Pilani Hyderabad — 20-hour Hackathon</h3><p>Participated in a 20-hour hackathon at BITS Pilani Hyderabad</p></div><span>Hackathon</span></article>
        </div>
        <div className="learning-grid reveal"><article><p className="section-label">Education</p><h3>B.Tech Computer Science and Engineering</h3><p>GITAM University</p><span>2023 — 2027</span></article><article><p className="section-label">Continuous learning</p><h3>NxtWave CCBP 4.0</h3><p>Ongoing exploration of RAG, vector databases and AI automation.</p></article></div>
      </section>

      <section className="contact section container reveal" id="contact"><p className="section-label">05 / Contact</p><h2>Let&apos;s build something<br/><span>meaningful.</span></h2><a className="contact-link" href="mailto:kandavallialekya52@gmail.com">kandavallialekya52@gmail.com <Arrow/></a><div className="socials"><a href="https://github.com/alekya780" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/alekya-kandavalli/" target="_blank" rel="noreferrer">LinkedIn</a><a href="mailto:kandavallialekya52@gmail.com">Email</a></div></section>
    </main>

    <footer><div className="container footer"><p>© 2026 Alekya Kandavalli</p><a href="#top">Back to top ↑</a></div></footer>
  </>;
}
