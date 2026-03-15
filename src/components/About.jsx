import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import '../styles/about.css';

const About = () => {
  const sectionRef = useScrollReveal();

  const stats = [
    { value: 'MERN', label: 'Full-Stack Stack' },
    { value: '120h', label: 'UI/UX Diploma' },
    { value: '8', label: 'Major Projects' },
  ];

  return (
    <section id="about" ref={sectionRef}>
      <div className="section-header reveal">
        <span className="section-num">01</span>
        <h2 className="section-title">About</h2>
        <div className="section-line"></div>
      </div>

      <div className="about-grid">
        <div className="about-text reveal">
          <p>
            I'm a motivated IT fresher pursuing a <strong>Bachelor in Information Technology (BIT)</strong> at Tribhuvan University, with hands-on experience across networking, full-stack web development, and UI/UX design.
          </p>
          <p>
            I'm a <strong>Certified UI/UX Designer</strong> with a 120-hour diploma from SkillShikshya, and I bring both technical depth and design sensibility to every project I work on.
          </p>
          <p>
            I'm passionate about building <strong>user-centric digital products</strong> that solve real problems. Seeking an entry-level role in IT Support, Web Development, or UI/UX Design to apply my skills within a dynamic, growth-oriented team.
          </p>
          <div className="contact-pills-container">
            <a className="contact-pill" href="mailto:kumarabhinav8693@gmail.com">
              <span className="dot"></span>kumarabhinav8693@gmail.com
            </a>
            <a className="contact-pill" href="tel:+9779819830922">
              <span className="dot"></span>+977 9819830922
            </a>
          </div>
        </div>

        <div className="about-stats reveal">
          {stats.map((stat, index) => (
            <div className="stat-card" key={index}>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;