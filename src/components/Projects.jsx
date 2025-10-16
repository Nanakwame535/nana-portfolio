import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "Fact Checking Website",
      description: "Developed a comprehensive fact-checking platform that verifies information and identifies misinformation using advanced verification algorithms and reliable data sources.",
      tech: ["Python", "Web Scraping", "Data Analysis", "Flask", "SQL"],
      link: "https://github.com/Nanakwame535"
    },
    {
      title: "Security Assessment Tool",
      description: "A cybersecurity tool designed to analyze network vulnerabilities and provide security recommendations for enhanced system protection.",
      tech: ["Python", "Network Security", "Penetration Testing", "Bash Scripting"],
      link: "https://github.com/Nanakwame535"
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <h3>{project.title}</h3>
              <p style={{color: '#8892b0', marginBottom: '1rem'}}>{project.description}</p>
              <div className="tech-stack">
                {project.tech.map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
              </div>
              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  color: '#64ffda',
                  textDecoration: 'none',
                  fontWeight: 'bold'
                }}
              >
                View on GitHub →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;