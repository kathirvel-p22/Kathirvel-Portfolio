import React, { useRef, useEffect } from 'react';
import './Projects.css';

const projects = [
  {
    title: 'TerraBreath AI – Real-Time Earth Intelligence & Disaster Warning',
    sub: 'React.js, Node.js, Python, FastAPI, PostgreSQL, Geospatial Analytics, ML',
    desc: 'Developed real-time Earth Intelligence platform with satellite imagery integration achieving 92% accuracy in flood-risk assessment serving 100+ users. Engineered microservices architecture processing 10,000+ geospatial data points daily with 65% reduction in analysis time across 5 geographic regions.',
    tags: ['#React.js', '#Python', '#FastAPI', '#PostgreSQL', '#Geospatial', '#ML'],
    titleColor: '#10b981',
    subColor: '#10b981',
    imgBg: 'linear-gradient(135deg,#0a2a1a,#0d3a28)',
    imgEmoji: '🌍',
    link: 'https://github.com/kathirvel-p22',
    side: 'left',
  },
  {
    title: 'AutoHealX – AI-Powered Self-Healing Cloud Monitoring',
    sub: 'React.js, Node.js, Python, PostgreSQL, Docker, ML Analytics, Kubernetes',
    desc: 'Developed intelligent anomaly detection system executing automated incident recovery reducing downtime by 78% and improving uptime to 99.7%. Built real-time infrastructure dashboards processing 50,000+ events per minute with ML-driven root-cause analysis for 150+ failure patterns.',
    tags: ['#React.js', '#Node.js', '#Python', '#Docker', '#Kubernetes', '#ML'],
    titleColor: '#3b82f6',
    subColor: '#3b82f6',
    imgBg: 'linear-gradient(135deg,#0a1a3a,#0d2a5a)',
    imgEmoji: '⚡',
    link: 'https://github.com/kathirvel-p22',
    side: 'right',
  },
  {
    title: 'Secure-PII Wallet – Privacy-First Digital Identity Management',
    sub: 'Flutter, Node.js, MySQL, AES-256, JWT, Blockchain, OAuth',
    desc: 'Engineered secure digital identity platform managing 5,000+ identities with military-grade AES-256 encryption achieving GDPR compliance. Implemented biometric and multi-factor authentication with role-based access control maintaining zero security incidents over 8 months production.',
    tags: ['#Flutter', '#Node.js', '#MySQL', '#AES-256', '#Blockchain', '#OAuth'],
    titleColor: '#a78bfa',
    subColor: '#a78bfa',
    imgBg: 'linear-gradient(135deg,#1a0a3a,#2a0a5a)',
    imgEmoji: '🔐',
    link: 'https://github.com/kathirvel-p22',
    side: 'left',
  },
  {
    title: 'JeduAI Connect – AI-Powered Multilingual Educational Platform',
    sub: 'Flutter, Node.js, Firebase, Google Gemini AI, LangChain, RAG, NLP',
    desc: 'Built AI learning platform leveraging Google Gemini AI and advanced NLP serving 200+ students with 85% engagement improvement across 12 languages. Engineered personalized tutoring system with RAG-based knowledge retrieval and automated content generation measuring 73% achievement gains.',
    tags: ['#Flutter', '#Gemini AI', '#LangChain', '#RAG', '#NLP', '#Firebase'],
    titleColor: '#f59e0b',
    subColor: '#f59e0b',
    imgBg: 'linear-gradient(135deg,#2a1a0a,#3a2510)',
    imgEmoji: '🎓',
    link: 'https://github.com/kathirvel-p22/JeduAi',
    side: 'right',
  },
  {
    title: 'LinkCortexa AI – Cybersecurity Threat Intelligence Platform',
    sub: 'React.js, Node.js, Python, ML, Ethereum, Blockchain, API Integration',
    desc: 'Developed AI cybersecurity platform analyzing 100,000+ daily security events with 91% true-positive rate identifying 150+ threats monthly. Built Chrome extension with browser-level threat interception and blockchain-based immutable logging on Ethereum Sepolia network.',
    tags: ['#React.js', '#Python', '#ML', '#Ethereum', '#Blockchain', '#Security'],
    titleColor: '#ef4444',
    subColor: '#ef4444',
    imgBg: 'linear-gradient(135deg,#2a0a0a,#3a1010)',
    imgEmoji: '🛡️',
    link: 'https://github.com/kathirvel-p22',
    side: 'left',
  },
  {
    title: 'Exam Hall Allocation System – Full Stack Enterprise Application',
    sub: 'PHP, Python, MySQL, JavaScript, Bootstrap, Algorithms',
    desc: 'Engineered automated allocation system for 500+ students using intelligent algorithms achieving 80% efficiency improvement. Implemented role-based security, real-time analytics dashboards, and automated report generation for enterprise deployment.',
    tags: ['#PHP', '#Python', '#MySQL', '#JavaScript', '#Bootstrap'],
    titleColor: '#f97316',
    subColor: '#f97316',
    imgBg: 'linear-gradient(135deg,#1a0a0a,#2a1510)',
    imgEmoji: '📝',
    link: 'https://github.com/kathirvel-p22/Exam_Hallallocation_Management',
    side: 'right',
  },
];

function ProjectItem({ project, index }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.classList.add('visible'); }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const isRight = project.side === 'right';

  return (
    <div className={`project-row reveal ${isRight ? 'row-reverse' : ''}`} ref={ref} style={{ transitionDelay: `${index * 0.1}s` }}>
      {/* Info */}
      <div className="project-info">
        <h3 style={{ color: project.titleColor }}>{project.title}</h3>
        {project.sub && <div className="project-sub" style={{ color: project.subColor }}>{project.sub}</div>}
        <p>{project.desc}</p>
        <div className="project-tags">
          {project.tags.map((t, i) => <span key={i} className="tag">{t}</span>)}
        </div>
      </div>

      {/* Dot */}
      <div className="project-center">
        <div className="project-dot" style={{ background: project.titleColor, boxShadow: `0 0 15px ${project.titleColor}55` }} />
      </div>

      {/* Image */}
      <div className="project-img-wrap">
        <div className="project-img-placeholder" style={{ background: project.imgBg }}>
          <span>{project.imgEmoji}</span>
        </div>
        <a href={project.link} target="_blank" rel="noopener noreferrer" className="view-btn">View Project →</a>
      </div>
    </div>
  );
}

export default function Projects() {
  const refs = [useRef(null), useRef(null)];
  useEffect(() => {
    refs.forEach(r => {
      if (!r.current) return;
      const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) r.current.classList.add('visible'); }, { threshold: 0.1 });
      obs.observe(r.current);
    });
  }, []);

  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title reveal" ref={refs[0]}>Latest <span>Works</span></h2>
      <div className="section-line reveal" ref={refs[1]} />

      <div className="projects-timeline">
        <div className="timeline-line" />
        {projects.map((p, i) => <ProjectItem key={i} project={p} index={i} />)}
      </div>

      {/* Note box */}
      <div className="project-note reveal">
        <p>
          <span className="note-label">Achievements:</span> Solved 155+ LeetCode problems with 70-day coding streak • 
          1000+ GitHub commits • SIH 2025 participant • Full Stack Web Development Intern at Brainery Spot Technology
        </p>
        <div className="currently-bar">
          <span className="dot-live" />
          <span>PROFESSIONAL STRENGTHS</span>
          <span className="mastering-badge">AI/ML & NLP Solutions</span>
          <span className="mastering-badge">Geospatial Analytics</span>
          <span className="mastering-badge">Cloud Architecture & DevOps</span>
          <span className="mastering-badge">Cybersecurity & Blockchain</span>
        </div>
      </div>
    </section>
  );
}
