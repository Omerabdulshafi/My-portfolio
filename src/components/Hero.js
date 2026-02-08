import React from 'react';
import { motion } from 'framer-motion';
import Typed from 'react-typed';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <motion.div
            className="hero-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="hero-subtitle">Hi, I'm</h3>
            <h1 className="hero-title">Omer Abdulshafi Abdulrahman</h1>
            
            <div className="typed-container">
              <Typed
                strings={[
                  'Full-Stack Developer',
                  'Public Health Student',
                  'Tech & Health Advocate',
                  'MERN Stack Developer'
                ]}
                typeSpeed={50}
                backSpeed={30}
                loop
                className="typed-text"
              />
            </div>

            <p className="hero-description">
              I build functional, modern web applications. I'm passionate about leveraging 
              technology to solve challenges in healthcare and public health systems.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                View My Projects
              </a>
              <a href="#contact" className="btn btn-secondary">
                Contact Me
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
                <FaGithub />
              </a>
              <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer">
                <FaLinkedin />
              </a>
              <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer">
                <FaTwitter />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-image"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="image-placeholder">
              {/* Add your professional photo here */}
              <div className="profile-image">
                <div className="image-frame">
                  <span className="initials">OAA</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;