import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-content">
          <div className="logo">Nana Mensah</div>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#chatbot">Chat</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;