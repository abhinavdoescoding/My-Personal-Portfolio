import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import '../styles/skills.css';

const Skills = () => {
  const sectionRef = useScrollReveal();

  const skillGroups = [
    {
      icon: '⚙️',
      title: 'Web & App Development',
      accent: 'var(--accent)',
      skills: [
        'HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 
        'Express.js', 'MongoDB', 'REST APIs', 'JWT Auth', 'C / C++'
      ]
    },
    {
      icon: '🎨',
      title: 'UI/UX & Design',
      accent: 'var(--accent2)',
      skills: [
        'Figma', 'Adobe XD', 'Adobe Illustrator', 'Adobe Photoshop', 
        'Canva', 'Wireframing', 'Prototyping', 'Responsive Design', 
        'Design Systems', 'UI Kits', 'UX Research'
      ]
    }
  ];

  return (
    <section id="skills" ref={sectionRef}>
      <div className="section-header reveal">
        <span className="section-num">02</span>
        <h2 className="section-title">Skills</h2>
        <div className="section-line"></div>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <div 
            className="skill-group reveal" 
            key={index}
            style={{ '--group-accent': group.accent }}
          >
            <div className="skill-group-icon">{group.icon}</div>
            <div className="skill-group-title">{group.title}</div>
            {group.skills.map((skill, skillIndex) => (
              <span key={skillIndex} className="skill-tag">{skill}</span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;