import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import '../styles/education.css';

const Education = () => {
  const sectionRef = useScrollReveal();

  const educationHistory = [
    {
      date: '2021 — Present',
      title: 'Bachelor in Information Technology (BIT)',
      subtitle: 'Patan Multiple Campus, Tribhuvan University · Lalitpur, Nepal',
      description: 'Coursework includes computer networking, database systems, web technologies, and software engineering.'
    },
    {
      date: '2018 — 2020',
      title: '10+2 Science',
      subtitle: 'Triton International SS/College · Kathmandu, Nepal',
      description: null
    },
    {
      date: 'Prior',
      title: 'School Leaving Certificate (SEE)',
      subtitle: 'Bhanu Bhakta Academy · Janakpurdham, Nepal',
      description: null
    }
  ];

  return (
    <section id="education" ref={sectionRef}>
      <div className="section-header reveal">
        <span className="section-num">04</span>
        <h2 className="section-title">Education</h2>
        <div className="section-line"></div>
      </div>

      <div className="edu-certs-grid">
        <div className="timeline reveal">
          {educationHistory.map((edu, index) => (
            <div className="timeline-item" key={index}>
              <div className="timeline-date">{edu.date}</div>
              <div className="timeline-title">{edu.title}</div>
              <div className="timeline-sub">{edu.subtitle}</div>
              {edu.description && <div className="timeline-desc">{edu.description}</div>}
            </div>
          ))}
        </div>

        <div className="reveal">
          <h3 className="certifications-title">Certifications</h3>
          <div className="cert-card">
            <span className="cert-badge">Certified</span>
            <div className="cert-title">UI/UX Designer — Diploma Course</div>
            <div className="cert-issuer">SkillShikshya · Reg. No. 333272/080/081</div>
            <div className="cert-detail">
              Completed a comprehensive 120-hour UI/UX Design Diploma covering user-centered design, prototyping, and responsive design. Tools mastered: Figma and Adobe XD through real-world case studies and redesign exercises.
            </div>
            <div className="cert-id">UIUXDDC8271 · certification.skillshikshya.com</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;