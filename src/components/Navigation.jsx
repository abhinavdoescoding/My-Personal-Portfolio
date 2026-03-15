import React from 'react';
import useSmoothScroll from '../hooks/useSmoothScroll';
import '../styles/navigation.css';

const Navigation = () => {
  const scrollToSection = useSmoothScroll();

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav>
      <a href="#hero" className="nav-logo" onClick={(e) => scrollToSection(e, '#hero')}>
        AK<span>.</span>
      </a>
      <ul className="nav-links">
        {navLinks.map((link) => (
          <li key={link.name}>
            <a href={link.href} onClick={(e) => scrollToSection(e, link.href)}>
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;