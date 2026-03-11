import React, { useRef, useState, useMemo, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Float, MeshDistortMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';

/* ─────────────────────────────────────────────────────────────────────────────
   DATA  (sourced from resume + LinkedIn)
───────────────────────────────────────────────────────────────────────────── */
const DATA = {
  name: 'Aakash Kuragayala',
  title: 'Research Engineer & AI Engineer',
  email: 'aakashkuragayala40@gmail.com',
  phone: '+66-0621648374',
  location: 'Pathum Thani, Thailand',
  linkedin: 'linkedin.com/in/aakash-kuragayala-102a78233',
  linkedinFull: 'https://www.linkedin.com/in/aakash-kuragayala-102a78233/',
  github: 'github.com/aakashkuragayala',
  hackerrank: 'hackerrank.com/aakashkuragayala',
  bio: "Research Engineer & AI Engineer at AIT Thailand, specializing in Large Language Models, Data Engineering, and intelligent systems. Completed M.S. in Data Science & AI in 1.5 years with full research and total credits — no shortcuts. I build AI that creates real-world impact, from empathetic mental health chatbots to Alzheimer's detection systems.",
  headline: 'Research Engineer | MS in Data Science and AI | LLM Research | Academic Reviewer | Ex-Blockchain Research Intern | NYCU Taiwan, La Trobe Australia',

  education: [
    {
      school: 'Asian Institute of Technology (AIT)',
      degree: 'M.S. Data Science & Artificial Intelligence',
      period: 'Aug 2024 – Dec 2025',
      location: 'Pathumthani, Thailand',
      gpa: '3.04 / 4.0',
      badge: '✅ Completed in 1.5 years · Full Research · All Credits',
      icon: '🎓',
    },
    {
      school: 'Presidency University',
      degree: 'B.Tech Computer Science Engineering (AI & ML)',
      period: 'Oct 2020 – Jun 2024',
      location: 'Bangalore, India',
      gpa: '7.94 / 10.0',
      badge: '📌 NSS Volunteer · Tech Fest Organizer',
      icon: '🏛️',
    },
  ],

  experience: [
    {
      role: 'Research Engineer',
      company: 'Asian Institute of Technology (AIT)',
      period: 'Feb 2026 – Present',
      location: 'Bangkok, Thailand',
      color: '#4f46e5',
      badge: '🟢 Current',
      points: [
        'Leading Data Engineering and Large Language Model (LLM) research at AIT.',
        'Developing and fine-tuning advanced AI systems for real-world academic and industrial applications.',
        'Contributing to publications, research pipelines, and student-facing AI initiatives at the institute.',
      ],
    },
    {
      role: 'Member of Reviewer Panel',
      company: 'International Journal of DeepTech in Medical Science & Technology',
      period: 'Jul 2025 – Present',
      location: 'Remote',
      color: '#0ea5e9',
      badge: '🟢 Active',
      points: [
        'Evaluating and reviewing academic papers in DeepTech, AI, and Medical Science domains.',
        'Providing expert feedback to authors on methodology, results, and writing quality.',
        'Upholding rigorous peer-review standards for an international scientific journal.',
      ],
    },
    {
      role: 'Web Development Intern',
      company: 'OAAA – Office of Advancement & Alumni Affairs, AIT',
      period: 'Aug 2025 – Oct 2025',
      location: 'Pathum Thani, Thailand',
      color: '#06b6d4',
      badge: null,
      points: [
        'Redesigned and updated the official AIT giving portal (giving.ait.ac.th) with modern UI/UX.',
        'Implemented responsive design enhancements improving donor engagement and accessibility.',
        'Collaborated with the communications team to align the web presence with AIT brand standards.',
      ],
    },
    {
      role: 'General Secretary, Student Union',
      company: 'AIT Student Union',
      period: 'Jan 2025 – Jun 2025',
      location: 'Pathum Thani, Thailand',
      color: '#8b5cf6',
      badge: null,
      points: [
        'Elected to represent a diverse international student body of 2,000+ students at AIT.',
        'Led student engagement initiatives, coordinated major campus events, and liaised with administration.',
        'Championed inclusivity, welfare, and student-driven policy changes across the institution.',
      ],
    },
    {
      role: 'Research Intern',
      company: 'National Yang Ming Chiao Tung University (NYCU), Taiwan',
      period: 'Oct 2023 – Jan 2024',
      location: 'Hsinchu, Taiwan',
      color: '#6366f1',
      badge: null,
      points: [
        'Conducted data analysis research at NYCU (IIPP), one of Taiwan\'s top technology universities.',
        'Developed a Python-based data logging interface for the HP 4140B precision DC meter.',
        'Engineered clean architecture for seamless data capture, retrieval, visualization, and analysis.',
      ],
    },
    {
      role: 'Research Intern – Blockchain & Data Analysis',
      company: 'La Trobe University Australia',
      period: 'Jul 2023 – Oct 2023',
      location: 'Bengaluru, India',
      color: '#a78bfa',
      badge: null,
      points: [
        'Investigated Blockchain technology applications in academic and enterprise research contexts.',
        'Collaborated with researchers on Marketing Data Analysis and fraud detection using ML models.',
        'Analyzed large datasets of call records to identify fraudulent patterns with statistical methods.',
      ],
    },
    {
      role: 'Freelance Content Writer',
      company: 'Self-Employed',
      period: 'Jan 2021 – Aug 2022',
      location: 'Bangalore, India',
      color: '#d946ef',
      badge: null,
      points: [
        'Wrote informative, SEO-optimized articles helping brands showcase their products and services.',
        'Created content spanning blog posts, press releases, and marketing campaigns.',
        'Developed story concepts and visual content strategies for diverse marketing initiatives.',
      ],
    },
  ],

  skills: {
    'Programming': ['Python', 'C', 'R', 'JavaScript', 'HTML5', 'CSS', 'XHTML'],
    'AI / ML': ['TensorFlow', 'Keras', 'PyTorch', 'Hugging Face', 'Scikit-learn', 'OpenCV', 'NLTK', 'Feature Engineering', 'Supervised ML'],
    'LLM / NLP': ['LangChain', 'Transformers', 'PEFT', 'LoRA', 'QLoRA', 'RAG', 'CoT Prompting', 'FAISS', 'Sentence-Transformers', 'Unsloth', 'SLMs'],
    'Data Engineering': ['Data Analysis', 'Data Engineering', 'Research Analysis', 'SQL', 'MongoDB', 'Power BI', 'Tableau', 'MATLAB'],
    'Tools & Platforms': ['Docker', 'Streamlit', 'GitHub', 'VS Code', 'Azure', 'Apache'],
    'Research & Leadership': ['Paper Writing', 'Document Review', 'Peer Review', 'Event Management', 'Educational Leadership', 'Blockchain'],
  },

  projects: [
    {
      title: 'Mental Health Chatbot',
      subtitle: 'Master Research · Published',
      description: 'Engineered a therapeutic chatbot by fine-tuning Llama 3 8B using QLoRA and RAG pipelines. Implemented Chain-of-Thought prompting to minimize hallucinations. Validated with ROUGE, BLEU, METEOR metrics on A100 GPU.',
      tags: ['Python', 'Llama 3 8B', 'QLoRA', 'RAG', 'CoT', 'LangChain', 'FAISS', 'A100 GPU'],
      color: '#6366f1',
      accent: '#818cf8',
      emoji: '🧠',
    },
    {
      title: 'AIT Giving Portal Redesign',
      subtitle: 'Web Development · OAAA AIT',
      description: 'Redesigned giving.ait.ac.th — the official AIT donor portal. Implemented modern UI/UX enhancements, responsive layouts, and improved accessibility to boost donor engagement.',
      tags: ['HTML5', 'CSS', 'JavaScript', 'UI/UX', 'Responsive Design'],
      color: '#0ea5e9',
      accent: '#38bdf8',
      emoji: '🌐',
    },
    {
      title: 'AI Caption Generator',
      subtitle: 'Social Media AI Tool',
      description: 'AI-powered caption generator for social media using DistilGPT-2 fine-tuned with RAG and FAISS. Integrated CoT prompting for Gen Z-style trendy captions with a Streamlit web interface.',
      tags: ['Python', 'DistilGPT-2', 'RAG', 'FAISS', 'LangChain', 'Streamlit'],
      color: '#7c3aed',
      accent: '#a78bfa',
      emoji: '✍️',
    },
    {
      title: "Alzheimer's Detection System",
      subtitle: 'Healthcare AI',
      description: "AI-powered Alzheimer's stage detection using TensorFlow/Keras and Random Forest. Supports CT-scan and MRI image analysis with custom demographic visualizations and correlation heatmaps.",
      tags: ['Python', 'TensorFlow', 'Keras', 'Random Forest', 'Streamlit', 'Matplotlib'],
      color: '#10b981',
      accent: '#34d399',
      emoji: '🏥',
    },
    {
      title: 'HP 4140B Python Interface',
      subtitle: 'Lab Instrumentation · NYCU Taiwan',
      description: 'Automated data collection system for the HP 4140B Precision DC Source/Measure Unit at NYCU Taiwan. Acquires, measures, and records voltage and current data with clean visualization.',
      tags: ['Python', 'PyVISA', 'Data Acquisition', 'Instrumentation'],
      color: '#f59e0b',
      accent: '#fbbf24',
      emoji: '⚡',
    },
    {
      title: 'Scam Call Baiter',
      subtitle: 'NLP Security Tool',
      description: 'Text classification system using CNNs to detect scam messages across emails, texts, and online comments. Built with TensorFlow and scikit-learn for robust multi-class classification.',
      tags: ['Python', 'TensorFlow', 'CNN', 'Scikit-learn', 'NLP'],
      color: '#ef4444',
      accent: '#f87171',
      emoji: '🛡️',
    },
  ],

  certifications: [
    { name: 'Machine Learning', issuer: 'IIT Kanpur (E&ICT Academy)', icon: '🤖' },
    { name: 'IBM Quantum Challenge: Spring 2023', issuer: 'IBM', icon: '⚛️' },
    { name: 'La Trobe Internship Certificate', issuer: 'La Trobe University Australia', icon: '🎓' },
    { name: 'IIPP / NYCU Internship Certificate', issuer: 'NYCU Taiwan', icon: '🏭' },
    { name: 'SQL Basic & Intermediate', issuer: 'HackerRank', icon: '💾' },
    { name: 'CSS Certification', issuer: 'HackerRank', icon: '🎨' },
    { name: 'Supervised Machine Learning', issuer: 'Coursera', icon: '📊' },
    { name: 'Real Life ML & Data Science Projects', issuer: 'Udemy', icon: '🔬' },
    { name: 'Agile Scrum Foundation', issuer: 'SkillUp', icon: '⚙️' },
    { name: 'Introduction to AI', issuer: 'Coursera', icon: '🧠' },
  ],

  honors: [
    {
      title: 'Best Outstanding Negotiator',
      event: 'Best Diplomats Bangkok 2025',
      description: 'Awarded for effective representation of Coal India and excellence in strategic dialogue at the international diplomacy summit.',
      icon: '🏆',
    },
    {
      title: 'General Secretary, Student Union',
      event: 'Asian Institute of Technology, Jan–Jun 2025',
      description: 'Elected to represent 2,000+ international students; led major campus events, student welfare initiatives, and administration liaisons.',
      icon: '🌐',
    },
    {
      title: 'IIT Kanpur Winter Program',
      event: 'Indian Institute of Technology Kanpur',
      description: 'Selected for the prestigious IIT Kanpur winter program — a competitive, nationally recognized short-term training in Machine Learning.',
      icon: '🏅',
    },
    {
      title: 'Academic Journal Reviewer',
      event: 'Int. Journal of DeepTech in Medical Science, Jul 2025',
      description: 'Invited to serve on the reviewer panel for an international scientific journal covering DeepTech, AI, and Medical Science research.',
      icon: '📝',
    },
  ],
};

/* ─────────────────────────────────────────────────────────────────────────────
   3D BACKGROUND
───────────────────────────────────────────────────────────────────────────── */
function ParticleField() {
  const ref = useRef();
  const sphere = useMemo(() => random.inSphere(new Float32Array(8000), { radius: 2 }), []);
  useFrame((_, delta) => {
    ref.current.rotation.x -= delta / 18;
    ref.current.rotation.y -= delta / 24;
  });
  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial transparent color="#6366f1" size={0.004} sizeAttenuation depthWrite={false} opacity={0.7} />
      </Points>
    </group>
  );
}

function FloatingOrb({ position, color, speed, distort, scale }) {
  return (
    <Float speed={speed} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh position={position} scale={scale}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial color={color} speed={speed} distort={distort} transparent opacity={0.18} />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ParticleField />
      <ambientLight intensity={0.3} />
      <FloatingOrb position={[3, 1, -3]} color="#6366f1" speed={2} distort={0.5} scale={1.6} />
      <FloatingOrb position={[-3.5, -1, -2]} color="#8b5cf6" speed={3} distort={0.4} scale={1.2} />
      <FloatingOrb position={[0, 2.5, -4]} color="#0ea5e9" speed={1.5} distort={0.6} scale={0.9} />
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   COMPONENTS
───────────────────────────────────────────────────────────────────────────── */
function NavBar({ active }) {
  const links = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Certifications', 'Contact'];
  return (
    <nav className="navbar">
      <div className="nav-logo">AK<span className="logo-dot">.</span></div>
      <ul className="nav-links">
        {links.map(l => (
          <li key={l}>
            <a href={`#${l.toLowerCase()}`} className={active === l.toLowerCase() ? 'nav-active' : ''}>
              {l}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function HeroSection() {
  const [typed, setTyped] = useState('');
  const titles = ['Research Engineer', 'Data Scientist', 'AI Engineer', 'LLM Researcher', 'Academic Reviewer'];
  const [tIdx, setTIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const target = titles[tIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        if (charIdx < target.length) {
          setTyped(target.slice(0, charIdx + 1));
          setCharIdx(c => c + 1);
        } else {
          setTimeout(() => setDeleting(true), 1800);
        }
      } else {
        if (charIdx > 0) {
          setTyped(target.slice(0, charIdx - 1));
          setCharIdx(c => c - 1);
        } else {
          setDeleting(false);
          setTIdx(i => (i + 1) % titles.length);
        }
      }
    }, deleting ? 50 : 90);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, tIdx]);

  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <div className="hero-tag">🟢 Research Engineer @ AIT Thailand</div>
        <h1 className="hero-name">
          {DATA.name.split(' ').map((w, i) => (
            <span key={i} className="name-word" style={{ animationDelay: `${i * 0.15}s` }}>{w}&nbsp;</span>
          ))}
        </h1>
        <div className="hero-typed">
          <span className="typed-text">{typed}</span>
          <span className="cursor">|</span>
        </div>
        <p className="hero-bio">{DATA.bio}</p>
        <div className="hero-cta">
          <a href="#projects" className="btn-primary">View My Work</a>
          <a href="#contact" className="btn-outline">Get in Touch</a>
        </div>
        <div className="hero-stats">
          <div className="stat"><span className="stat-num">6+</span><span className="stat-label">Projects</span></div>
          <div className="stat-divider" />
          <div className="stat"><span className="stat-num">7</span><span className="stat-label">Roles</span></div>
          <div className="stat-divider" />
          <div className="stat"><span className="stat-num">10+</span><span className="stat-label">Certifications</span></div>
        </div>
      </div>
      <div className="hero-scroll">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="section-inner">
        <SectionTitle label="About Me" title="Who I Am" />
        <div className="about-grid">
          <div className="about-text">
            <p>{DATA.bio}</p>
            <p style={{ marginTop: '1.2rem', color: 'var(--text-muted)' }}>
              I completed my Master's in Data Science &amp; AI at the Asian Institute of Technology in just 1.5 years,
              finishing with full research and all required credits — no skipping. I currently hold a Research Engineer
              position at AIT and also serve as an Academic Reviewer for an international DeepTech journal.
              Previously elected General Secretary of the AIT Student Union, I balance research excellence with
              impactful institutional leadership.
            </p>
            <div className="about-info">
              <div className="info-item"><span className="info-label">📍 Location</span><span>{DATA.location}</span></div>
              <div className="info-item"><span className="info-label">📧 Email</span><span>{DATA.email}</span></div>
              <div className="info-item"><span className="info-label">📞 Phone</span><span>{DATA.phone}</span></div>
              <div className="info-item"><span className="info-label">🔗 LinkedIn</span><span>794 followers</span></div>
            </div>
          </div>
          <div className="education-cards">
            <h3 className="sub-heading">Education</h3>
            {DATA.education.map((edu, i) => (
              <div className="edu-card" key={i}>
                <div className="edu-icon">{edu.icon}</div>
                <div className="edu-body">
                  <div className="edu-school">{edu.school}</div>
                  <div className="edu-degree">{edu.degree}</div>
                  <div className="edu-meta">
                    <span>{edu.period}</span>
                    <span className="edu-gpa">GPA: {edu.gpa}</span>
                  </div>
                  <div className="edu-location">📍 {edu.location}</div>
                  {edu.badge && <div className="edu-badge">{edu.badge}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="section section-alt">
      <div className="section-inner">
        <SectionTitle label="Career" title="Work Experience" />
        <div className="timeline">
          {DATA.experience.map((exp, i) => (
            <div className="timeline-item" key={i}>
              <div className="timeline-dot" style={{ background: exp.color }} />
              <div className="timeline-card">
                <div className="exp-header">
                  <div>
                    <div className="exp-role-row">
                      <div className="exp-role">{exp.role}</div>
                      {exp.badge && <span className="exp-badge">{exp.badge}</span>}
                    </div>
                    <div className="exp-company" style={{ color: exp.color }}>{exp.company}</div>
                  </div>
                  <div className="exp-meta">
                    <span className="exp-period">{exp.period}</span>
                    <span className="exp-location">📍 {exp.location}</span>
                  </div>
                </div>
                <ul className="exp-points">
                  {exp.points.map((p, j) => (
                    <li key={j}><span className="bullet" style={{ background: exp.color }} />{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className={`project-card ${hovered ? 'project-hovered' : ''}`}
      style={{ '--card-color': project.color, '--card-accent': project.accent }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="project-emoji">{project.emoji}</div>
      <div className="project-subtitle">{project.subtitle}</div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.description}</p>
      <div className="project-tags">
        {project.tags.map(t => <span key={t} className="tag">{t}</span>)}
      </div>
      <div className="project-glow" style={{ background: `radial-gradient(circle at 50% 100%, ${project.color}44, transparent 70%)` }} />
    </div>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="section">
      <div className="section-inner">
        <SectionTitle label="Portfolio" title="Featured Projects" />
        <div className="projects-grid">
          {DATA.projects.map((p, i) => <ProjectCard key={i} project={p} />)}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="section section-alt">
      <div className="section-inner">
        <SectionTitle label="Expertise" title="Technical Skills" />
        <div className="skills-grid">
          {Object.entries(DATA.skills).map(([category, items]) => (
            <div className="skill-category" key={category}>
              <h3 className="skill-cat-title">{category}</h3>
              <div className="skill-pills">
                {items.map(s => <div key={s} className="skill-pill">{s}</div>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CertificationsSection() {
  return (
    <section id="certifications" className="section">
      <div className="section-inner">
        <SectionTitle label="Achievements" title="Certifications & Honors" />
        <div className="certs-honors-grid">
          <div>
            <h3 className="sub-heading" style={{ marginBottom: '1.5rem' }}>🏅 Certifications</h3>
            <div className="certs-grid">
              {DATA.certifications.map((c, i) => (
                <div className="cert-card" key={i}>
                  <span className="cert-icon">{c.icon}</span>
                  <div>
                    <div className="cert-name">{c.name}</div>
                    <div className="cert-issuer">{c.issuer}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="sub-heading" style={{ marginBottom: '1.5rem' }}>🏆 Honors & Awards</h3>
            {DATA.honors.map((h, i) => (
              <div className="honor-card" key={i}>
                <div className="honor-icon">{h.icon}</div>
                <div>
                  <div className="honor-title">{h.title}</div>
                  <div className="honor-event">{h.event}</div>
                  <p className="honor-desc">{h.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="section section-alt">
      <div className="section-inner contact-inner">
        <SectionTitle label="Let's Connect" title="Get In Touch" />
        <p className="contact-intro">
          I'm open to research collaborations, AI/ML engineering roles, and data science opportunities.
          Let's build something amazing together!
        </p>
        <div className="contact-cards">
          <a href={`mailto:${DATA.email}`} className="contact-card">
            <span className="contact-icon">📧</span>
            <span className="contact-label">Email</span>
            <span className="contact-value">{DATA.email}</span>
          </a>
          <a href={`tel:${DATA.phone}`} className="contact-card">
            <span className="contact-icon">📞</span>
            <span className="contact-label">Phone</span>
            <span className="contact-value">{DATA.phone}</span>
          </a>
          <a href={DATA.linkedinFull} target="_blank" rel="noreferrer" className="contact-card">
            <span className="contact-icon">💼</span>
            <span className="contact-label">LinkedIn</span>
            <span className="contact-value">View Profile</span>
          </a>
          <a href={`https://${DATA.github}`} target="_blank" rel="noreferrer" className="contact-card">
            <span className="contact-icon">🌐</span>
            <span className="contact-label">GitHub</span>
            <span className="contact-value">View Code</span>
          </a>
          <a href={`https://${DATA.hackerrank}`} target="_blank" rel="noreferrer" className="contact-card">
            <span className="contact-icon">⌨️</span>
            <span className="contact-label">HackerRank</span>
            <span className="contact-value">View Profile</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ label, title }) {
  return (
    <div className="section-title">
      <span className="section-label">{label}</span>
      <h2 className="section-heading">{title}</h2>
      <div className="section-divider" />
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logo">AK<span className="logo-dot">.</span></div>
        <p className="footer-copy">© 2026 Aakash Kuragayala · Research Engineer & AI Engineer · AIT Thailand</p>
        <div className="footer-links">
          <a href={DATA.linkedinFull} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`https://${DATA.github}`} target="_blank" rel="noreferrer">GitHub</a>
          <a href={`https://${DATA.hackerrank}`} target="_blank" rel="noreferrer">HackerRank</a>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   MAIN APP
───────────────────────────────────────────────────────────────────────────── */
export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { threshold: 0.4 }
    );
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="app">
      <div className="canvas-bg">
        <Canvas camera={{ position: [0, 0, 1.5] }} gl={{ antialias: true }}>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      <NavBar active={activeSection} />
      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}