import React from 'react';
import { FaHeart, FaCode } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <FaCode className="footer-logo-icon" />
            <span className="footer-logo-text">Omer Abdulshafi</span>
          </div>

          <p className="footer-tagline">
            Full-Stack Developer • Public Health Student • Tech & Health Advocate
          </p>

          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#blog">Blog</a>
            <a href="#contact">Contact</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms</a>
          </div>

          <div className="footer-social">
            <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer">
              Twitter
            </a>
            <a href="https://medium.com/@yourusername" target="_blank" rel="noopener noreferrer">
              Medium
            </a>
          </div>

          <div className="footer-bottom">
            <p>
              &copy; {currentYear} Omer Abdulshafi Abdulrahman. All rights reserved.
              <br />
              Built with <FaHeart className="heart-icon" /> and <FaCode className="code-icon" />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;