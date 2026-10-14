import React, { useState, useEffect } from 'react';
import './Navbar.css';

const links = ['About', 'Skills', 'Projects', 'Blog', 'FAQs', 'Contact'];
const RESUME_LINK = 'https://drive.google.com/uc?export=download&id=1NYC4p--3NHifnRhrjK8UajrgHyQY2zGY';

export default function Navbar() {
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = document.querySelectorAll('section[id]');
      let cur = '';
      sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id; });
      setActive(cur);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <a href="#hero" className="logo">
        {'{ '}<span>Kathirvel</span>{' }'}
      </a>
      <div className="nav-links">
        {links.map(l => (
          <a
            key={l}
            href={l === 'Blog' ? 'https://kathirvel-p.blogspot.com/' : `#${l.toLowerCase()}`}
            className={active === l.toLowerCase() ? 'active' : ''}
            target={l === 'Blog' ? '_blank' : '_self'}
            rel={l === 'Blog' ? 'noopener noreferrer' : ''}
          >{l}</a>
        ))}
      </div>
      <a href={RESUME_LINK} target="_blank" rel="noopener noreferrer" className="btn-resume">Resume <span>↓</span></a>
    </nav>
  );
}
