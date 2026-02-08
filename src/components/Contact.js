import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { 
  FaEnvelope, FaPhone, FaMapMarkerAlt, 
  FaPaperPlane, FaCheckCircle, FaExclamationCircle 
} from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      // In production, use your actual backend URL
      // const response = await axios.post('http://localhost:5000/api/contact', formData);
      
      // Mock successful response for demo
      setTimeout(() => {
        setStatus({ 
          type: 'success', 
          message: 'Message sent successfully! I\'ll get back to you soon.' 
        });
        setFormData({ name: '', email: '', message: '' });
        setLoading(false);
      }, 1000);

    } catch (error) {
      setStatus({ 
        type: 'error', 
        message: 'Error sending message. Please try again.' 
      });
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: 'Email',
      info: 'omer.abdulshafi@example.com',
      link: 'mailto:omer.abdulshafi@example.com'
    },
    {
      icon: <FaPhone />,
      title: 'Phone',
      info: '+249 123 456 789',
      link: 'tel:+249123456789'
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Location',
      info: 'Sudan',
      link: '#'
    }
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-title">
          <h2>Get In Touch</h2>
          <p>Interested in collaborating or have a project in mind? Let's connect!</p>
        </div>

        <div className="contact-container">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3>Contact Information</h3>
            <p className="contact-description">
              I'm always open to discussing new opportunities, whether it's a 
              freelance project, a health tech initiative, or just a chat about 
              technology and public health.
            </p>

            <div className="contact-details">
              {contactInfo.map((item, index) => (
                <div key={index} className="contact-detail">
                  <div className="contact-icon">{item.icon}</div>
                  <div className="contact-text">
                    <h4>{item.title}</h4>
                    <a href={item.link} className="contact-link">
                      {item.info}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="availability">
              <h4>Availability</h4>
              <p>Currently available for:</p>
              <ul>
                <li>Freelance Projects</li>
                <li>Health Tech Collaborations</li>
                <li>Research Partnerships</li>
                <li>Technical Consulting</li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-container"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Tell me about your project or inquiry..."
                />
              </div>

              {status.message && (
                <div className={`form-status ${status.type}`}>
                  {status.type === 'success' ? <FaCheckCircle /> : <FaExclamationCircle />}
                  <span>{status.message}</span>
                </div>
              )}

              <button 
                type="submit" 
                className="btn btn-primary submit-btn"
                disabled={loading}
              >
                {loading ? 'Sending...' : (
                  <>
                    Send Message <FaPaperPlane />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;