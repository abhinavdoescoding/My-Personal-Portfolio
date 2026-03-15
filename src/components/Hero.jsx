import React from 'react';
import useSmoothScroll from '../hooks/useSmoothScroll';
import '../styles/hero.css';

const Hero = () => {
  const scrollToSection = useSmoothScroll();

  const handleDownloadCV = () => {
    // Create a link element
    const link = document.createElement('a');
    
    // Path to your CV file in the public folder
    link.href = '/Abhinav Kumar CV.pdf';
    
    // The filename that will be used when downloading
    link.download = 'Abhinav Kumar CV.pdf';
    
    // Append to body, click, and remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="hero">
      <div className="hero-grid-bg"></div>
      <div className="hero-accent-blob"></div>

      <div className="hero-eyebrow">Available for work · Lalitpur, Nepal</div>
      <h1 className="hero-name">
        Abhinav<br /><em>Kumar</em>
      </h1>
      <p className="hero-tagline">
        IT Support · Full-Stack Web Developer · UI/UX Designer — BIT Student at Tribhuvan University building user-centric digital products.
      </p>

      <div className="hero-cta-row">
        <a href="#projects" className="btn-primary" onClick={(e) => scrollToSection(e, '#projects')}>
          View My Work
        </a>
        <a href="#contact" className="btn-ghost" onClick={(e) => scrollToSection(e, '#contact')}>
          Get In Touch
        </a>
        <button className="btn-ghost" onClick={handleDownloadCV}>
          Download CV
        </button>
      </div>

      <div className="hero-scroll-hint">
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;