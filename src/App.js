import React, { useState, useEffect } from 'react';
import './App.css';
import {
  setupServiceWorkerUpdate,
  setupOnlineStatusListeners,
  requestNotificationPermission,
  addPWAStyles,
  isOnline,
} from './pwaUtils';

function App() {
  const [activeNav, setActiveNav] = useState('home');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isAppOnline, setIsAppOnline] = useState(navigator.onLine);

  // Initialize PWA features on app mount
  useEffect(() => {
    // Setup PWA utilities
    addPWAStyles();
    setupServiceWorkerUpdate();
    setupOnlineStatusListeners();
    requestNotificationPermission();

    // Update online status
    const handleOnlineStatusChange = () => {
      setIsAppOnline(navigator.onLine);
    };

    window.addEventListener('online', handleOnlineStatusChange);
    window.addEventListener('offline', handleOnlineStatusChange);

    return () => {
      window.removeEventListener('online', handleOnlineStatusChange);
      window.removeEventListener('offline', handleOnlineStatusChange);
    };
  }, []);

  const handleNavClick = (section) => {
    setActiveNav(section);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="App">
      {/* Offline Indicator */}
      {!isAppOnline && (
        <div className="offline-indicator">
          📡 You are offline - Using cached data
        </div>
      )}

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">My Portfolio</div>
          <ul className="nav-menu">
            <li><a href="#home" className={activeNav === 'home' ? 'active' : ''} onClick={() => handleNavClick('home')}>HOME</a></li>
            <li><a href="#about" className={activeNav === 'about' ? 'active' : ''} onClick={() => handleNavClick('about')}>ABOUT</a></li>
            <li><a href="#projects" className={activeNav === 'projects' ? 'active' : ''} onClick={() => handleNavClick('projects')}>PROJECTS</a></li>
            <li><a href="#contact" className={activeNav === 'contact' ? 'active' : ''} onClick={() => handleNavClick('contact')}>CONTACT</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to My Portfolio</h1>
          <p>Creative Developer & Designer</p>
          <p className="subtitle">Building beautiful and functional experiences</p>
          <button className="cta-button">Explore My Work</button>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <h2>About Me</h2>
        <div className="about-content">
          <p>I'm a passionate developer and designer with expertise in modern web technologies. I love creating elegant solutions to complex problems.</p>
          <div className="skills">
            <div className="skill">React</div>
            <div className="skill">JavaScript</div>
            <div className="skill">CSS</div>
            <div className="skill">Web Design</div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects" id="projects">
        <h2>Featured Projects</h2>
        <div className="projects-grid">
          <div className="project-card">
            <div className="project-image"></div>
            <h3>Project One</h3>
            <p>A modern React application showcasing best practices</p>
          </div>
          <div className="project-card">
            <div className="project-image"></div>
            <h3>Project Two</h3>
            <p>Responsive design with beautiful UI components</p>
          </div>
          <div className="project-card">
            <div className="project-image"></div>
            <h3>Project Three</h3>
            <p>Full-stack application with modern architecture</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <h2>Get In Touch</h2>
        {submitted && <div className="success-message">Message sent successfully!</div>}
        <form className="contact-form" onSubmit={handleFormSubmit}>
          <input 
            type="text" 
            name="name" 
            placeholder="Your Name" 
            value={formData.name}
            onChange={handleFormChange}
            required 
          />
          <input 
            type="email" 
            name="email" 
            placeholder="Your Email" 
            value={formData.email}
            onChange={handleFormChange}
            required 
          />
          <textarea 
            name="message" 
            placeholder="Your Message" 
            rows="5"
            value={formData.message}
            onChange={handleFormChange}
            required 
          ></textarea>
          <button type="submit" className="submit-button">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2026 My Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
