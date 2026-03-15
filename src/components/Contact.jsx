import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import '../styles/contact.css';

const Contact = () => {
  const sectionRef = useScrollReveal();

  const contactInfo = [
    {
      icon: '📧',
      label: 'Email',
      value: 'kumarabhinav8693@gmail.com',
      link: null
    },
    {
      icon: '📱',
      label: 'Phone',
      value: '+977 9819830922',
      link: null
    },
    {
      icon: '💼',
      label: 'LinkedIn',
      value: 'linkedin.com/in/abhinav-kumar12',
      link: 'https://linkedin.com/in/abhinav-kumar12'
    },
    {
      icon: '🐙',
      label: 'GitHub',
      value: 'github.com/abhinavdoescoding',
      link: 'https://github.com/abhinavdoescoding'
    },
    {
      icon: '📍',
      label: 'Location',
      value: 'Patan, Lalitpur, Nepal',
      link: null
    }
  ];

  const languages = [
    { name: 'English', level: 'Professional' },
    { name: 'Nepali', level: 'Fluent' },
    { name: 'Maithili', level: 'Native' }
  ];

  return (
    <section id="contact" ref={sectionRef}>
      <div className="section-header reveal">
        <span className="section-num">05</span>
        <h2 className="section-title">Contact</h2>
        <div className="section-line"></div>
      </div>

      <div className="contact-grid">
        <div className="reveal">
          <div className="contact-intro">
            Let's build something <em>great</em> together.
          </div>
          <p className="contact-sub">
            I'm open to entry-level opportunities in IT Support, Web Development, or UI/UX Design. Whether you have a project in mind or just want to connect — reach out.
          </p>

          <ul className="contact-info-list">
            {contactInfo.map((info, index) => (
              <li key={index}>
                <div className="ci-icon">{info.icon}</div>
                <div>
                  <div className="ci-label">{info.label}</div>
                  <div className="ci-value">
                    {info.link ? (
                      <a href={info.link} target="_blank" rel="noopener noreferrer">
                        {info.value}
                      </a>
                    ) : (
                      info.value
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal">
          <h3 className="languages-title">Languages</h3>
          <div className="lang-grid">
            {languages.map((lang, index) => (
              <div className="lang-bar" key={index}>
                <span className="lang-name">{lang.name}</span>
                <span className="lang-level">{lang.level}</span>
              </div>
            ))}
          </div>

          <div className="opportunities-box">
            <div className="opportunities-label">Currently</div>
            <div className="opportunities-title">Open to Opportunities</div>
            <div className="opportunities-subtitle">IT Support · Web Development · UI/UX Design</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;