import React from 'react';

const Skills = () => {
  const skills = [
    {
      title: "Programming",
      items: ["Java", "Python", "SQL", "JavaScript"]
    },
    {
      title: "Cybersecurity",
      items: ["Network Security", "Threat Analysis", "Vulnerability Assessment", "Security Protocols"]
    },
    {
      title: "IT Fundamentals",
      items: ["System Administration", "Network Management", "Database Security", "Incident Response"]
    }
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card">
              <h3>{skill.title}</h3>
              <ul style={{listStyle: 'none', textAlign: 'left'}}>
                {skill.items.map((item, idx) => (
                  <li key={idx} style={{marginBottom: '0.5rem', color: '#8892b0'}}>
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;