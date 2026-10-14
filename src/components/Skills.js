import React, { useRef, useEffect } from 'react';
import './Skills.css';

const categories = [
  {
    name: 'Languages',
    skills: [
      { name: 'PYTHON', icon: 'https://cdn.simpleicons.org/python/3776AB', bg: '#0a1a2e' },
      { name: 'JAVASCRIPT', icon: 'https://cdn.simpleicons.org/javascript/F7DF1E', bg: '#1a1800' },
      { name: 'JAVA', icon: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzODQgNTEyIj48cGF0aCBmaWxsPSIjRTc2RjAwIiBkPSJNMjc3LjcgMzEyLjljOS44LTYuNyAxMy44LTE3LjMgNi45LTIzLjQtMy42LTMuMy0xMC00LjktMTYuMi00LjktNi4wIDAtMTIuOCAxLjgtMTkuNiA1LjMtNy45IDQuMi0xMy4yIDEwLjMtMTMuNiAxNi4yLS4zIDQuMiAxLjggOC41IDYuNiAxMS43IDEzLjYgOS4xIDM1LjkgOS40IDM1LjkgOS40em0tNTAuMiA4My40YzYuMiA0LjYgMTMuNiA2LjkgMjEuOCA2LjkgNi4yIDAgMTIuOC0xLjYgMTkuNi00LjggNy45LTMuNyAxMy4yLTkuMSAxMy42LTE1LjIuMy00LjItMS44LTguNS02LjYtMTEuNy0xMy42LTkuMS0zNS45LTkuNC0zNS45LTkuNHptNTAuMiA4My40YzYuMiA0LjYgMTMuNiA2LjkgMjEuOCA2LjkgNi4yIDAgMTIuOC0xLjYgMTkuNi00LjggNy45LTMuNyAxMy4yLTkuMSAxMy42LTE1LjIuMy00LjItMS44LTguNS02LjYtMTEuNy0xMy42LTkuMS0zNS45LTkuNC0zNS45LTkuNHoiLz48L3N2Zz4=', bg: '#1e0f00' },
    ],
  },
  {
    name: 'Web & Mobile',
    skills: [
      { name: 'REACT.JS', icon: 'https://cdn.simpleicons.org/react/61DAFB', bg: '#1a3a4a' },
      { name: 'NODE.JS', icon: 'https://cdn.simpleicons.org/nodedotjs/339933', bg: '#0a1e0a' },
      { name: 'FLUTTER', icon: 'https://cdn.simpleicons.org/flutter/02569B', bg: '#0a1a2e' },
      { name: 'HTML5', icon: 'https://cdn.simpleicons.org/html5/E34F26', bg: '#1e1008' },
      { name: 'CSS3', icon: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzODQgNTEyIj48cGF0aCBmaWxsPSIjMTU3MkI2IiBkPSJNMCAwaDM4NGw0OCA1MTItMTkyIDY0TDQ4IDUxMnptMzE2LjkgMzk1LjdsLTEyNC45IDQxLjYtMTI0LjktNDEuNkw1Ni4xIDExNi4xaDI3MS44eiIvPjwvc3ZnPg==', bg: '#0a1a2e' },
    ],
  },
  {
    name: 'Databases',
    skills: [
      { name: 'POSTGRESQL', icon: 'https://cdn.simpleicons.org/postgresql/4169E1', bg: '#0a1a2e' },
      { name: 'MYSQL', icon: 'https://cdn.simpleicons.org/mysql/4479A1', bg: '#0a1a2e' },
      { name: 'FIREBASE', icon: 'https://cdn.simpleicons.org/firebase/FFCA28', bg: '#1e1800' },
      { name: 'SUPABASE', icon: 'https://cdn.simpleicons.org/supabase/3FCF8E', bg: '#0a1e15' },
    ],
  },
  {
    name: 'AI/ML/NLP',
    skills: [
      { name: 'RAG', icon: 'https://cdn.simpleicons.org/openai/412991', bg: '#0a0a20' },
      { name: 'PROMPT ENGINEERING', icon: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjNDEyOTkxIiBkPSJNMjU2IDhDMTE5IDggOCAxMTkgOCAyNTZzMTExIDI0OCAyNDggMjQ4IDI0OC0xMTEgMjQ4LTI0OFMzOTMgOCAyNTYgOHptMCAzNjhjLTY2LjMgMC0xMjAtNTMuNy0xMjAtMTIwczUzLjctMTIwIDEyMC0xMjAgMTIwIDUzLjcgMTIwIDEyMC01My43IDEyMC0xMjAgMTIwem0wLTIwMGMtNDQuMiAwLTgwIDM1LjgtODAgODBzMzUuOCA4MCA4MCA4MCA4MC0zNS44IDgwLTgwLTM1LjgtODAtODAtODB6Ii8+PC9zdmc+', bg: '#0a0a20' },
      { name: 'GEOSPATIAL ANALYTICS', icon: 'https://cdn.simpleicons.org/mapbox/000000', bg: '#0a2a1a' },
      { name: 'LANGCHAIN', icon: 'https://cdn.simpleicons.org/chainlink/375BD2', bg: '#0a1030' },
    ],
  },
  {
    name: 'Cloud & DevOps',
    skills: [
      { name: 'DOCKER', icon: 'https://cdn.simpleicons.org/docker/2496ED', bg: '#001525' },
      { name: 'KUBERNETES', icon: 'https://cdn.simpleicons.org/kubernetes/326CE5', bg: '#0a1030' },
      { name: 'AWS', icon: 'https://cdn.simpleicons.org/amazonaws/232F3E', bg: '#0a0a0a' },
      { name: 'CI/CD', icon: 'https://cdn.simpleicons.org/githubactions/2088FF', bg: '#0a1a2e' },
    ],
  },
  {
    name: 'Security & Blockchain',
    skills: [
      { name: 'AES-256 ENCRYPTION', icon: 'https://cdn.simpleicons.org/letsencrypt/003A70', bg: '#0a1a2e' },
      { name: 'JWT', icon: 'https://cdn.simpleicons.org/jsonwebtokens/000000', bg: '#0a0a0a' },
      { name: 'OAUTH', icon: 'https://cdn.simpleicons.org/auth0/EB5424', bg: '#1e0f00' },
      { name: 'ETHEREUM', icon: 'https://cdn.simpleicons.org/ethereum/3C3C3D', bg: '#0a0a1a' },
      { name: 'BLOCKCHAIN', icon: 'https://cdn.simpleicons.org/bitcoin/F7931A', bg: '#1e1000' },
    ],
  },
];

function CategoryBlock({ cat, delay }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.classList.add('visible'); }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div className="skill-category reveal" ref={ref} style={{ transitionDelay: `${delay}s` }}>
      <h3><span className="cat-bar" />{cat.name}</h3>
      <div className="skills-icons-grid">
        {cat.skills.map((s, si) => (
          <div className="skill-card" key={si} style={{ background: s.bg }}>
            <img src={s.icon} alt={s.name} onError={e => { e.target.style.opacity = 0.3; }} />
            <span>{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const refs = [useRef(null), useRef(null), useRef(null)];
  useEffect(() => {
    refs.forEach(r => {
      if (!r.current) return;
      const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) r.current.classList.add('visible'); }, { threshold: 0.1 });
      obs.observe(r.current);
    });
  }, []);
  return (
    <section id="skills" className="skills-section">
      <h2 className="section-title reveal" ref={refs[0]}>Tech Stack <span>Expertise</span></h2>
      <div className="section-line reveal" ref={refs[1]} />
      <p className="skills-subtitle reveal" ref={refs[2]}>A professional toolkit optimized for performance and scalability</p>
      <div className="skills-grid">
        {categories.map((cat, ci) => (
          <CategoryBlock key={ci} cat={cat} delay={ci * 0.12} />
        ))}
      </div>
    </section>
  );
}
