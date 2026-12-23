export interface Project { title: string; tags: string; year: string; url: string; link: string; art: "cubes" | "wave" | "plan" | "grid"; summary: string }
export const EMAIL = "yugandharsaindane@gmail.com";
export const projects: Project[] = [
  { title: "AI Data Analytics", tags: "Python, LangGraph, Power BI", year: "2026", url: "https://autonomousdataanalysis-demo.streamlit.app/", link: "View demo", art: "cubes",
    summary: "5-agent pipeline that automates BI workflows, with a QA layer that recomputes every KPI in Python." },
  { title: "OffCampus", tags: "Gemini, OpenSearch, Node.js", year: "2026", url: "https://offcampusindia.me/", link: "View live", art: "wave",
    summary: "AI resume matching and hybrid search over 12,000+ job postings ingested weekly." },
  { title: "3D Mind", tags: "PyTorch, Deep Learning", year: "2025", url: "https://github.com/canboyedits/3D-Mind", link: "GitHub", art: "plan",
    summary: "Segments MRI scans into interactive 3D brain models. Top 50 at MumbaiHacks." },
  { title: "One Campus School", tags: "PostgreSQL, Express, React", year: "2025", url: "https://onecampusschool.me", link: "View live", art: "grid",
    summary: "School ERP for 1,400+ students with analytics, PDF reports and SMS alerts." },
];
export const experience = [
  { role: "Software Engineering Intern", org: "NZYM Technologies, remote (paid)", when: "Mar 2026 – Apr 2026", points: [
    "Designed PostgreSQL JSONB models and CSV export pipelines; joined code reviews and production debugging.",
    "Built offline-safe draft saving with IndexedDB, Zustand and Service Workers.",
    "Fixed sync race conditions between local storage and Supabase by redesigning state hydration."] },
  { role: "Full-Stack Developer Intern", org: "The Digital Pillar, remote", when: "Dec 2025 – Jan 2026", points: [
    "Built a QR ordering platform with automated validation, improving order accuracy by 25%.",
    "Built a real-time admin dashboard, reducing menu update latency by 40%."] },
];
export const education = [
  { role: "B.E. Computer Engineering (Honours in Data Science)", org: "TSSM's BSCOER, SPPU, Pune", when: "Aug 2023 – Jul 2027", points: ["Academic performance: 10.00 (FE), 9.15 (SE), 9.20 (TE) (BE-JULY2027)"] },
  { role: "Higher Secondary Certificate", org: "Fergusson College, Pune", when: "Jun 2021 – May 2023", points: ["HSC: 81%. MHT-CET: 85 percentile"] },
];
export const skills: [string, string][] = [
  ["Languages", "Python, SQL, Java, C++, JavaScript, TypeScript"],
  ["AI, ML & Data", "Pandas, NumPy, PyTorch, TensorFlow, Matplotlib, Automated EDA, Multi-Agent Systems, LangGraph, Gemini API, Power BI, DAX"],
  ["Databases & Cloud", "PostgreSQL, MongoDB, Redis, AWS (EC2, OpenSearch), Docker, Nginx, CI/CD"],
  ["Backend & Frameworks", "FastAPI, Node.js, Express.js, React, Next.js, REST APIs"],
  ["Tools", "Git, GitHub, Jupyter, Jenkins, Postman"],
  ["Computer Science", "DSA, DBMS, OOP, System Design, Semantic Modeling"],
];
