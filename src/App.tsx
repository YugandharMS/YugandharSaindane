import { useEffect, useState } from "react";
import Art from "./Art";
import Contact from "./Contact";
import { projects, experience, education, skills, type Project } from "./data";

function Clock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);
  return <span>{now.toISOString().slice(11, 16)} UTC</span>;
}

function Card({ p, n, className = "" }: { p: Project; n: number; className?: string }) {
  return (
    <a className={`box card ${className}`} href={p.url} target="_blank" rel="noreferrer">
      <header><b>PROJECT 0{n}: {p.title.toUpperCase()}</b><span>• [0{n}/04]</span></header>
      <div className="frame">{p.art === "plan"
        ? <img className="project-image" src={`${import.meta.env.BASE_URL}Brain.png.jpeg`} alt="3D Mind brain MRI model" />
        : <Art kind={p.art} />}</div>
      <p className="summary">{p.summary}</p>
      <footer><span>{p.tags}</span><span>{p.link} ↗</span></footer>
    </a>
  );
}

function Timeline({ id, title, items }: { id: string; title: string; items: typeof experience }) {
  return (
    <section className="box section" id={id}>
      <h2>{title}</h2>
      {items.map(x => (
        <article key={x.role}>
          <header><h3>{x.role}</h3><span>{x.when}</span></header>
          <p>{x.org}</p>
          <ul>{x.points.map(t => <li key={t}>{t}</li>)}</ul>
        </article>
      ))}
    </section>
  );
}

export default function App() {
  const [photo, setPhoto] = useState(true);
  const [showGpa, setShowGpa] = useState(false);
  return (
    <main>
      <nav className="box">
        <a className="brand" href="#top">◩ YUGANDHAR — DEV</a>
        <div>{["Projects", "Experience", "Education", "Skills", "Contact"].map(l => <a key={l} href={`#${l.toLowerCase()}`}>{l.toUpperCase()}</a>)}</div>
        <aside><Clock /><span className="badge">● AVAILABLE FOR WORK</span></aside>
      </nav>

      <div className="grid" id="top">
        <span id="projects" />
        <section className="box hero cross">
          <h1>BUILDING DATA SYSTEMS<br />&amp; INTELLIGENT PIPELINES</h1>
          <p>DATA SCIENCE &amp; PYTHON DEVELOPER • BASED IN PUNE</p>
          <div><a className="bracket" href="#projects">VIEW SELECTED WORK ↓</a><a className="bracket" href={`${import.meta.env.BASE_URL}resume.pdf`} download="YugandharResumeVersion200.pdf">DOWNLOAD RESUME ↓</a><span>Pune, Maharashtra, India</span></div>
        </section>

        <section className="box identity cross">
          <div className="photo">{photo ? <img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Yugandhar Saindane" onError={() => setPhoto(false)} /> : <b>YS</b>}</div>
          <p>01 / IDENTITY<br />SYSTEM_V2.6</p>
        </section>

        <Card p={projects[0]} n={1} className="p1" />
        <Card p={projects[1]} n={2} className="p2" />
        <div className="stack">
          <div className="box"><p>PHILOSOPHY // 01</p><strong>CLEAN PIPELINES.<br />VERIFIED NUMBERS.<br />USEFUL INTELLIGENCE.</strong></div>
          <Card p={projects[2]} n={3} className="slim" />
        </div>

        <div className="box stats">
          <b>{showGpa ? "GPA 9.20 [TE]" : "ACADEMICS"}</b>
          <svg viewBox="0 0 120 50" role="img" aria-label="Academic performance: FE 10.00, SE 9.15, TE 9.20">
            <path d="M10 8L60 34L110 33" fill="none" stroke="#000" />
            {[[10, 8], [60, 34], [110, 33]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" />)}
          </svg>
          <button className="toggle" aria-pressed={showGpa} aria-label="Show latest GPA" onClick={() => setShowGpa(!showGpa)}><i /></button>
        </div>
        <div className="box services">
          <b>CORE SERVICES</b>
          {["DATA ANALYTICS & AUTOMATION", "AI AGENTS & MACHINE LEARNING", "BACKEND & SYSTEM DESIGN"].map((s, i) => <p key={s}>0{i + 1} — {s}</p>)}
        </div>
        <Contact />
      </div>

      <div id="projects-more"><Card p={projects[3]} n={4} className="wide" /></div>
      <Timeline id="experience" title="EXPERIENCE" items={experience} />
      <Timeline id="education" title="EDUCATION" items={education} />
      <section className="box section" id="skills">
        <h2>TECHNICAL SKILLS</h2>
        {skills.map(([k, v]) => <p className="skill" key={k}><b>{k}</b><span>{v}</span></p>)}
      </section>
      <footer className="box end">
        <span>© 2026 YUGANDHAR SAINDANE</span>
        <span><a href="https://github.com/YugandharMS">GITHUB ↗</a> <a href="https://www.linkedin.com/in/yugandhar-saindane-569645297">LINKEDIN ↗</a></span>
      </footer>
    </main>
  );
}
