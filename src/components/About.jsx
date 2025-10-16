import React from 'react';
import Chatbot from './Chatbot';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <p style={{textAlign: 'center', maxWidth: '800px', margin: '0 auto', fontSize: '1.1rem', lineHeight: '1.8'}}>
            I'm an IT professional specializing in cybersecurity, dedicated to protecting digital assets 
            and staying ahead of emerging threats. My passion lies in understanding new cyber updates 
            and implementing robust security measures. When I'm not working on security solutions, 
            I enjoy watching soccer and exploring the latest technological advancements.
          </p>
          
          {/* Chatbot Section */}
          <div id="chatbot" className="chatbot-section">
            <h3 style={{textAlign: 'center', marginBottom: '2rem', color: '#64ffda'}}>
              Chat with My AI Assistant
            </h3>
            <Chatbot />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;