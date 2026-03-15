import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import { projects } from '../data/projects';
import '../styles/projects.css';

const Projects = () => {
  const sectionRef = useScrollReveal();

  return (
    <section id="projects" ref={sectionRef}>
      <div className="section-header reveal">
        <span className="section-num">03</span>
        <h2 className="section-title">Projects</h2>
        <div className="section-line"></div>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card reveal" key={index}>
            <div className="project-year">{project.year}</div>
            <div className="project-title">{project.title}</div>
            <div className="project-subtitle">{project.subtitle}</div>
            <p className="project-desc">{project.description}</p>
            <div className="project-tech">
              {project.tech.map((tech, techIndex) => (
                <span key={techIndex} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;