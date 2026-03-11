import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";

const NAV_LINKS = ["About", "Skills", "Projects", "Experience", "Contact"];

const SKILLS = {
  Languages: ["Python", "JavaScript", "TypeScript", "Dart", "SQL"],
  Backend: ["FastAPI", "Flask", "Node.js", "Express", "RESTful APIs", "Serverless"],
  Frontend: ["React.js", "Tailwind CSS", "Flutter", "Material UI", "GetX"],
  "Cloud & DevOps": ["Docker", "Firebase", "Git/GitHub", "CI/CD", "Azure"],
  "AI / ML": ["Computer Vision", "Human Detection", "KNN", "Cosine Similarity", "MLOps"],
  Databases: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firestore"],
};

const PROJECTS = [
  {
    title: "Smart Home Automation System with web control",
    subtitle: "AI-Powered IoT Ecosystem",
    desc: "Architected a full-stack system bridging Raspberry Pi 5 hardware with a React dashboard. Python (FastAPI) backend processes real-time human detection models trained on 7,219 images. Docker-containerized for seamless cross-hardware deployment.",
    tags: ["FastAPI", "React", "Docker", "Raspberry Pi", "Computer Vision"],
    year: "2025",
  },
  {
    title: "AI Wedding & Event Planner",
    subtitle: "Recommendation Engine",
    desc: "Engineered a recommendation system using KNN and Cosine Similarity algorithms. Managed big data integration for 3,500+ vendors and automated guest invitation workflows via SendGrid API.",
    tags: ["Flask", "Python", "KNN", "SendGrid", "Big Data"],
    year: "2024",
  },
  {
    title: "HotelElia",
    subtitle: "Full-Stack Hotel Management",
    desc: "Designed and built a full-stack hotel management platform using the MERN stack. Implemented secure user authentication and real-time state management for booking synchronization.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    year: "2023",
  },
  {
    title: "Visage Edge",
    subtitle: "Edge Computing @ Sri Lanka Telecom",
    desc: "Contributed to high-performance camera streaming and motion detection services. Optimized backend logic for edge computing modules to ensure low-latency real-time data processing.",
    tags: ["Edge Computing", "Motion Detection", "Agile", "Backend"],
    year: "2025",
  },
];

const EXPERIENCE = [
  {
    role: "Software Engineer Intern",
    company: "Sri Lanka Telecom",
    period: "March 2025 – September2025",
    desc: "Contributed to the Visage Edge project specializing in high-performance camera streaming and motion detection services. Optimized backend logic for edge computing modules to ensure low-latency real-time data processing. Collaborated in a distributed team using Agile methodologies, participating in sprint planning and stand-ups.",
  },
];

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function AnimSection({ children, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(48px)",
      transition: "opacity 0.75s ease, transform 0.75s ease",
    }}>
      {children}
    </div>
  );
}

function Avatar() {
  const [imgError, setImgError] = useState(false);
  
  const photoSrc = "/mycover_img.jpeg";
  return (
    <div style={{ position: "relative", width: 400, height: 400, flexShrink: 0 }}>
      <div style={{
        position: "absolute", inset: -4, borderRadius: "50%",
        background: "conic-gradient(from 0deg, #f7c948, #00d4ff, #4f9eff, #f7c948)",
        animation: "spin 4s linear infinite",
      }} />
      <div style={{ position: "absolute", inset: 3, borderRadius: "50%", background: "#0d0d18" }} />
      {!imgError ? (
        <img
          src={photoSrc}
          alt="Mathushan"
          onError={() => setImgError(true)}
          style={{
            position: "absolute", inset: 6,
            width: "calc(100% - 12px)", height: "calc(100% - 12px)",
            borderRadius: "50%", objectFit: "cover",
          }}
        />
      ) : (
        <div style={{
          position: "absolute", inset: 6, borderRadius: "50%",
          background: "linear-gradient(135deg, #845ef7, #339af0)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "2.8rem", fontWeight: 800, color: "#fff", letterSpacing: "-0.03em",
        }}>RM</div>
      )}
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await emailjs.send(
      "service_5gdnspu",
      "template_4jo4374",
      {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
      },
      "eViyS5j5FDjUjQIdV"
    );
    setSent(true);
    setFormData({ name: "", email: "", message: "" });
  } catch (error) {
    alert("Failed to send message. Please try again!");
  }
};
    

  const roles = ["Full Stack Engineer", "Python & React Expert", "AI/ML Integrator", "IoT Systems Builder", "Open to Work 🚀"];
  const roleIdx = useRef(0);
  const charIdx = useRef(0);
  const deleting = useRef(false);

  useEffect(() => {
    let timer;
    const tick = () => {
      const word = roles[roleIdx.current];
      if (!deleting.current) {
        setTyped(word.slice(0, ++charIdx.current));
        if (charIdx.current === word.length) { deleting.current = true; timer = setTimeout(tick, 2000); return; }
      } else {
        setTyped(word.slice(0, --charIdx.current));
        if (charIdx.current === 0) { deleting.current = false; roleIdx.current = (roleIdx.current + 1) % roles.length; }
      }
      timer = setTimeout(tick, deleting.current ? 50 : 85);
    };
    timer = setTimeout(tick, 600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].toLowerCase());
        if (el && window.scrollY + 130 >= el.offsetTop) { setActive(NAV_LINKS[i]); break; }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@300;400;500&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --bg: #020818; --surface: #040d24; --card: #061130; --border: #0d1f4a;
      --accent: #4f9eff; --teal: #00d4ff; --blue: #a78bfa;
      --text: #e8edf5; --muted: #6b7a99; --dim: #122040;
    }
    html { scroll-behavior: smooth; }
    body { background: var(--bg); color: var(--text); font-family: 'Outfit', sans-serif; overflow-x: hidden; }
    ::selection { background: rgba(132,94,247,0.3); }
    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 2px; }

    .grain { position:fixed; inset:0; pointer-events:none; z-index:998; opacity:0.03;
      background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
    .orb { position:fixed; border-radius:50%; pointer-events:none; z-index:0; filter:blur(80px); }
    .orb1 { width:700px; height:700px; background:radial-gradient(circle,rgba(132,94,247,0.09) 0%,transparent 70%); top:-200px; right:-200px; }
    .orb2 { width:500px; height:500px; background:radial-gradient(circle,rgba(0,201,167,0.07) 0%,transparent 70%); bottom:-100px; left:-150px; }

    nav { position:fixed; top:0; left:0; right:0; z-index:100; background:rgba(13,13,24,0.82); backdrop-filter:blur(24px); border-bottom:1px solid var(--border); }
    .nav-inner { max-width:1120px; margin:0 auto; padding:0 28px; height:62px; display:flex; align-items:center; justify-content:space-between; }
    .logo { font-size:1.1rem; font-weight:800; cursor:pointer; letter-spacing:-0.03em;
      background:linear-gradient(90deg,var(--accent),var(--teal)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
    .nav-links { display:flex; gap:4px; }
    .navbtn { background:none; border:none; cursor:pointer; font-family:'JetBrains Mono',monospace; font-size:0.78rem; padding:7px 14px; border-radius:7px; color:var(--muted); transition:all 0.2s; letter-spacing:0.04em; }
    .navbtn.on, .navbtn:hover { color:var(--text); background:var(--border); }
    .hbg { display:none; flex-direction:column; gap:5px; background:none; border:none; cursor:pointer; padding:8px; }
    .hbg span { width:22px; height:2px; background:var(--text); border-radius:2px; display:block; }
    @media(max-width:680px){
      .nav-links{display:none;}
      .nav-links.open{display:flex;flex-direction:column;position:absolute;top:62px;left:0;right:0;background:var(--surface);border-bottom:1px solid var(--border);padding:16px;gap:4px;}
      .hbg{display:flex;}
      .hero-inner{flex-direction:column-reverse;align-items:flex-start;}
    }

    .wrap { max-width:1120px; margin:0 auto; padding:110px 28px 72px; position:relative; z-index:1; }
    .hero { min-height:100vh; display:flex; flex-direction:column; justify-content:center; padding-top:64px; }
    .hero-inner { display:flex; align-items:center; gap:56px; flex-wrap:wrap; }
    .hero-text { flex:1; min-width:280px; }
    .badge { display:inline-flex; align-items:center; gap:8px; border:1px solid var(--teal); background:rgba(0,201,167,0.07); border-radius:100px; padding:6px 16px; font-family:'JetBrains Mono',monospace; font-size:0.7rem; color:var(--teal); letter-spacing:0.1em; margin-bottom:28px; }
    .bdot { width:7px; height:7px; background:var(--teal); border-radius:50%; animation:pulse 2s infinite; }
    @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(1.5)}}
    h1.name { font-size:clamp(2.6rem,6.5vw,5rem); font-weight:900; line-height:1.04; letter-spacing:-0.05em; margin-bottom:6px; }
    .fname { color:var(--text); }
    .lname { background:linear-gradient(135deg,var(--accent) 0%,var(--blue) 100%); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
    .loc { font-family:'JetBrains Mono',monospace; font-size:0.78rem; color:var(--muted); letter-spacing:0.06em; margin-bottom:14px; }
    .typed-wrap { font-family:'JetBrains Mono',monospace; font-size:clamp(0.9rem,2.2vw,1.2rem); color:var(--accent); margin-bottom:22px; min-height:1.8rem; }
    .cursor { display:inline-block; width:2px; height:1em; background:var(--accent); margin-left:2px; vertical-align:middle; animation:blink 1s step-end infinite; }
    @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
    .hero-desc { color:var(--muted); font-size:1rem; line-height:1.75; max-width:520px; margin-bottom:34px; }
    .hero-btns { display:flex; gap:12px; flex-wrap:wrap; margin-bottom:42px; }
    .btn-p { background:linear-gradient(135deg,var(--accent),#6641e0); color:#fff; border:none; padding:12px 26px; border-radius:8px; font-family:'Outfit',sans-serif; font-size:0.92rem; font-weight:700; cursor:pointer; transition:all 0.2s; }
    .btn-p:hover { transform:translateY(-2px); box-shadow:0 10px 36px rgba(132,94,247,0.45); }
    .btn-o { background:transparent; color:var(--text); border:1px solid var(--dim); padding:12px 26px; border-radius:8px; font-family:'Outfit',sans-serif; font-size:0.92rem; font-weight:600; cursor:pointer; transition:all 0.2s; }
    .btn-o:hover { border-color:var(--accent); color:var(--accent); transform:translateY(-2px); }
    .stats { display:flex; gap:32px; flex-wrap:wrap; padding-top:32px; border-top:1px solid var(--border); }
    .stat-n { font-size:1.8rem; font-weight:900; letter-spacing:-0.05em; color:var(--text); }
    .stat-n em { color:var(--teal); font-style:normal; }
    .stat-l { font-family:'JetBrains Mono',monospace; font-size:0.65rem; color:var(--muted); letter-spacing:0.12em; text-transform:uppercase; margin-top:2px; }

    @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}

    .photo-hint { background:rgba(132,94,247,0.08); border:1px dashed rgba(132,94,247,0.4); border-radius:10px; padding:12px 16px; font-family:'JetBrains Mono',monospace; font-size:0.68rem; color:var(--accent); margin-top:12px; text-align:center; line-height:1.7; max-width:220px; }

    .sec-lbl { font-family:'JetBrains Mono',monospace; font-size:0.7rem; color:var(--teal); letter-spacing:0.18em; text-transform:uppercase; margin-bottom:10px; }
    .sec-title { font-size:clamp(1.7rem,4vw,2.6rem); font-weight:900; letter-spacing:-0.04em; margin-bottom:44px; }
    .sec-title span { background:linear-gradient(90deg,var(--accent),var(--blue)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }

    .skills-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(210px,1fr)); gap:14px; }
    .sk-card { background:var(--card); border:1px solid var(--border); border-radius:12px; padding:22px; transition:border-color 0.25s,transform 0.25s; }
    .sk-card:hover { border-color:var(--accent); transform:translateY(-3px); }
    .sk-cat { font-family:'JetBrains Mono',monospace; font-size:0.67rem; color:var(--teal); letter-spacing:0.14em; text-transform:uppercase; margin-bottom:14px; }
    .sk-tags { display:flex; flex-wrap:wrap; gap:7px; }
    .sk-tag { background:var(--border); color:var(--text); font-family:'JetBrains Mono',monospace; font-size:0.72rem; padding:5px 11px; border-radius:5px; }

    .proj-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(270px,1fr)); gap:18px; }
    .proj-card { background:var(--card); border:1px solid var(--border); border-radius:14px; padding:26px; position:relative; overflow:hidden; transition:border-color 0.25s,transform 0.25s; }
    .proj-card::after { content:''; position:absolute; inset:0; background:linear-gradient(135deg,rgba(132,94,247,0.05) 0%,transparent 60%); pointer-events:none; }
    .proj-card:hover { border-color:var(--accent); transform:translateY(-4px); }
    .proj-year { font-family:'JetBrains Mono',monospace; font-size:0.68rem; color:var(--muted); letter-spacing:0.1em; margin-bottom:8px; }
    .proj-title { font-size:1.1rem; font-weight:800; letter-spacing:-0.03em; margin-bottom:2px; }
    .proj-sub { font-size:0.8rem; color:var(--teal); font-weight:500; margin-bottom:12px; }
    .proj-desc { color:var(--muted); font-size:0.87rem; line-height:1.68; margin-bottom:18px; }
    .proj-tags { display:flex; flex-wrap:wrap; gap:6px; }
    .proj-tag { background:rgba(132,94,247,0.14); color:var(--accent); font-family:'JetBrains Mono',monospace; font-size:0.68rem; padding:4px 9px; border-radius:4px; }

    .timeline { position:relative; }
    .timeline::before { content:''; position:absolute; left:9px; top:8px; bottom:8px; width:1px; background:var(--dim); }
    .tl-item { padding-left:38px; padding-bottom:40px; position:relative; }
    .tl-dot { position:absolute; left:4px; top:7px; width:11px; height:11px; background:var(--accent); border-radius:50%; border:2px solid var(--bg); }
    .tl-period { font-family:'JetBrains Mono',monospace; font-size:0.7rem; color:var(--teal); letter-spacing:0.08em; margin-bottom:6px; }
    .tl-role { font-size:1.05rem; font-weight:800; letter-spacing:-0.02em; }
    .tl-co { color:var(--muted); font-size:0.85rem; margin-bottom:10px; }
    .tl-desc { color:var(--muted); font-size:0.88rem; line-height:1.7; }

    .edu-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(260px,1fr)); gap:14px; margin-top:24px; }
    .edu-card { background:var(--card); border:1px solid var(--border); border-radius:12px; padding:22px; }
    .edu-deg { font-size:1rem; font-weight:700; letter-spacing:-0.02em; margin-bottom:6px; }
    .edu-school { color:var(--teal); font-size:0.85rem; font-weight:500; margin-bottom:4px; }
    .edu-yr { font-family:'JetBrains Mono',monospace; font-size:0.7rem; color:var(--muted); }

    .contact-grid { display:grid; grid-template-columns:1fr 1fr; gap:48px; align-items:start; }
    @media(max-width:680px){ .contact-grid{grid-template-columns:1fr;} }
    .contact-info h3 { font-size:1.3rem; font-weight:800; letter-spacing:-0.03em; margin-bottom:10px; }
    .contact-info p { color:var(--muted); line-height:1.72; margin-bottom:26px; font-size:0.92rem; }
    .c-links { display:flex; flex-direction:column; gap:10px; }
    .c-link { display:flex; align-items:center; gap:12px; color:var(--text); text-decoration:none; font-family:'JetBrains Mono',monospace; font-size:0.78rem; padding:11px 15px; background:var(--card); border:1px solid var(--border); border-radius:8px; transition:border-color 0.2s,color 0.2s; }
    .c-link:hover { border-color:var(--accent); color:var(--accent); }
    .fg { margin-bottom:14px; }
    .flbl { display:block; font-family:'JetBrains Mono',monospace; font-size:0.68rem; color:var(--muted); letter-spacing:0.12em; text-transform:uppercase; margin-bottom:7px; }
    .finput { width:100%; background:var(--card); border:1px solid var(--border); border-radius:8px; padding:11px 15px; color:var(--text); font-family:'Outfit',sans-serif; font-size:0.9rem; outline:none; transition:border-color 0.2s; }
    .finput:focus { border-color:var(--accent); }
    textarea.finput { resize:vertical; min-height:110px; }
    .sent { text-align:center; padding:32px; background:rgba(0,201,167,0.07); border:1px solid var(--teal); border-radius:12px; color:var(--teal); font-family:'JetBrains Mono',monospace; font-size:0.85rem; }

    footer { border-top:1px solid var(--border); text-align:center; padding:26px 24px; font-family:'JetBrains Mono',monospace; font-size:0.72rem; color:var(--muted); position:relative; z-index:1; }
    footer em { color:var(--accent); font-style:normal; }
  `;

  return (
    <>
      <style>{css}</style>
      <div className="grain" />
      <div className="orb orb1" />
      <div className="orb orb2" />

      {/* NAV */}
      <nav>
        <div className="nav-inner">
          <div className="logo" onClick={() => scrollTo("about")}>mathushan.dev</div>
          <div className={`nav-links${menuOpen ? " open" : ""}`}>
            {NAV_LINKS.map(n => (
              <button key={n} className={`navbtn${active === n ? " on" : ""}`} onClick={() => scrollTo(n)}>{n}</button>
            ))}
          </div>
          <button className="hbg" onClick={() => setMenuOpen(m => !m)}>
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="wrap hero" id="about">
        <div className="hero-inner">
          <div className="hero-text">
            <div className="badge"><span className="bdot" />AVAILABLE FOR HIRE</div>
            <h1 className="name">
              <span className="fname">Rasalingam</span><br />
              <span className="lname">Mathushan</span>
            </h1>
            <div className="loc">📍 Jaffna, Sri Lanka &nbsp;·&nbsp; 076 086 7769</div>
            <div className="typed-wrap">{typed}<span className="cursor" /></div>
            <p className="hero-desc">
              Full Stack Software Engineer with a <strong style={{color:"var(--text)"}}>BSc (Hons) in Software Engineering</strong>.
              Expert in building end-to-end <strong style={{color:"var(--text)"}}>Web & Mobile applications</strong> using <strong style={{color:"var(--text)"}}>Python (FastAPI/Flask)</strong> and{" "}
              <strong style={{color:"var(--text)"}}>React/TypeScript</strong>. Proven track record integrating AI/ML models into production-ready
               software and managing IoT-based hardware integrations.
            </p>
            <div className="hero-btns">
              <button className="btn-p" onClick={() => scrollTo("contact")}>Hire Me →</button>
              <button className="btn-o" onClick={() => scrollTo("projects")}>View Projects</button>
            </div>
            <div className="stats">
              {[["1+","Years Exp"],["4","Key Projects"],["7219","CV Training Images"],["BSc","Hons Degree"]].map(([n,l])=>(
                <div key={l}>
                  <div className="stat-n">{n}</div>
                  <div className="stat-l">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* PHOTO SECTION */}
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:12}}>
            <Avatar />
            
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="wrap" id="skills">
        <AnimSection>
          <div className="sec-lbl">// what I know</div>
          <div className="sec-title">Technical <span>Skills</span></div>
          <div className="skills-grid">
            {Object.entries(SKILLS).map(([cat, tags]) => (
              <div className="sk-card" key={cat}>
                <div className="sk-cat">{cat}</div>
                <div className="sk-tags">{tags.map(t => <span className="sk-tag" key={t}>{t}</span>)}</div>
              </div>
            ))}
          </div>
        </AnimSection>
      </section>

      {/* PROJECTS */}
      <section className="wrap" id="projects">
        <AnimSection>
          <div className="sec-lbl">// what I've built</div>
          <div className="sec-title">Featured <span>Projects</span></div>
          <div className="proj-grid">
            {PROJECTS.map(p => (
              <div className="proj-card" key={p.title}>
                <div className="proj-year">{p.year}</div>
                <div className="proj-title">{p.title}</div>
                <div className="proj-sub">{p.subtitle}</div>
                <div className="proj-desc">{p.desc}</div>
                <div className="proj-tags">{p.tags.map(t => <span className="proj-tag" key={t}>{t}</span>)}</div>
              </div>
            ))}
          </div>
        </AnimSection>
      </section>

      {/* EXPERIENCE + EDUCATION */}
      <section className="wrap" id="experience">
        <AnimSection>
          <div className="sec-lbl">// where I've worked & studied</div>
          <div className="sec-title">Experience & <span>Education</span></div>
          <div className="timeline">
            {EXPERIENCE.map(e => (
              <div className="tl-item" key={e.role}>
                <div className="tl-dot" />
                <div className="tl-period">{e.period}</div>
                <div className="tl-role">{e.role}</div>
                <div className="tl-co">@ {e.company}</div>
                <div className="tl-desc">{e.desc}</div>
              </div>
            ))}
          </div>
          <div className="edu-grid">
            {[
              {deg:"BSc (Hons) Software Engineering", school:"SLTC Research University, Colombo", yr:"Graduated 2025", division:"Second Class Lower Division", cgpa:"CGPA 3.05"},
              {deg:"G.C.E. Advanced Level — Physical Science", school:"J/Nelliady Central College", yr:"Completed 2018"},
            ].map(e => (
              <div className="edu-card" key={e.deg}>
                <div className="edu-deg">{e.deg}</div>
                <div className="edu-school">{e.school}</div>
                <div className="edu-yr">{e.yr}</div>
              </div>
            ))}
          </div>
        </AnimSection>
      </section>

      {/* CONTACT */}
      <section className="wrap" id="contact">
        <AnimSection>
          <div className="sec-lbl">// let's talk</div>
          <div className="sec-title">Get In <span>Touch</span></div>
          <div className="contact-grid">
            <div className="contact-info">
              <h3>Open to new opportunities</h3>
              <p>
                Whether you have a project, a full-time role, or just want to connect — I'm always happy to chat.
                I am <strong style={{color:"var(--text)"}}>flexible with any time zone</strong> and open to <strong style={{color:"var(--teal)"}}>Remote, Hybrid, or On-Site</strong> opportunities worldwide.
              </p>
              <div className="c-links">
                {[
                  {icon:"📧", label:"r.mathushan0299@gmail.com", href:"mailto:r.mathushan0299@gmail.com"},
                  {icon:"💼", label:"linkedin.com/in/rasalingam-mathushan", href:"https://linkedin.com/in/rasalingam-mathushan"},
                  {icon:"🐙", label:"github.com/Mathushan0299", href:"https://github.com/Mathushan0299"},
                  {icon:"📞", label:"076 086 7769", href:"tel:+94760867769"},
                  {icon:"💬", label:"WhatsApp: 075 223 8791", href:"https://wa.me/94752238791"},
                ].map(l => (
                  <a className="c-link" key={l.label} href={l.href} target="_blank" rel="noreferrer">
                    <span>{l.icon}</span>{l.label}
                  </a>
                ))}
              </div>
            </div>

            {sent ? (
              <div className="sent">✓ Message sent!<br/>I'll get back to you within 24 hours.</div>
            ) : (
              <form onSubmit={handleSubmit}>
                {[
                  {id:"name", label:"Your Name", type:"text", ph:"Mathu"},
                  {id:"email", label:"Email Address", type:"email", ph:"mathu@gmail.com"},
                ].map(f => (
                  <div className="fg" key={f.id}>
                    <label className="flbl" htmlFor={f.id}>{f.label}</label>
                    <input className="finput" id={f.id} type={f.type} placeholder={f.ph}
                      value={formData[f.id]} onChange={e => setFormData(d => ({...d, [f.id]: e.target.value}))} required />
                  </div>
                ))}
                <div className="fg">
                  <label className="flbl" htmlFor="message">Message</label>
                  <textarea className="finput" id="message" placeholder="Tell me about the opportunity..."
                    value={formData.message} onChange={e => setFormData(d => ({...d, message: e.target.value}))} required />
                </div>
                <button className="btn-p" type="submit" style={{width:"100%", marginTop:4}}>Send Message →</button>
              </form>
            )}
          </div>
        </AnimSection>
      </section>

      <footer>
        Designed & Built by <em>Rasalingam Mathushan</em> · {new Date().getFullYear()} · Jaffna, Sri Lanka
      </footer>
    </>
  );
}
