import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaNodeJs, FaReact, FaDatabase } from 'react-icons/fa';
import { SiMongodb, SiJavascript, SiHtml5, SiCss3 } from 'react-icons/si';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Fagama Design Portfolio",
      description: "A sleek, responsive portfolio for a creative designer with modern animations and smooth transitions.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "CSS3", "Framer Motion"],
      icons: [<FaReact />, <SiHtml5 />, <SiCss3 />],
      features: [
        "Dynamic project filtering",
        "Dark/Light mode toggle",
        "Smooth animations",
        "Responsive design"
      ],
      liveLink: "https://fagama-demo.netlify.app",
      githubLink: "https://github.com/yourusername/fagama-design"
    },
    {
      id: 2,
      title: "BIM Calculator",
      description: "A health-focused web application for calculating and tracking Body Mass Index with data visualization.",
      image: "/api/placeholder/400/250",
      technologies: ["Node.js", "MongoDB", "React", "Chart.js"],
      icons: [<FaNodeJs />, <SiMongodb />, <FaReact />, <SiJavascript />],
      features: [
        "User authentication",
        "BMI history tracking",
        "Health trend charts",
        "Personalized recommendations"
      ],
      liveLink: "https://bim-calculator-demo.netlify.app",
      githubLink: "https://github.com/yourusername/bim-calculator"
    },
    {
      id: 3,
      title: "Healthcare Management System",
      description: "A comprehensive platform for patient management and health information with role-based access.",
      image: "/api/placeholder/400/250",
      technologies: ["MERN Stack", "JWT Auth", "Redux"],
      icons: [<FaReact />, <FaNodeJs />, <SiMongodb />, <FaDatabase />],
      features: [
        "Role-based access control",
        "Appointment scheduling",
        "Secure patient data",
        "Analytics dashboard"
      ],
      liveLink: "https://healthcare-demo.netlify.app",
      githubLink: "https://github.com/yourusername/healthcare-app"
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-title">
          <h2>Featured Projects</h2>
          <p>Showcasing my technical skills combined with health-focused solutions</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="tech-icons">
                    {project.icons.map((icon, i) => (
                      <span key={i} className="tech-icon">{icon}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                
                <div className="project-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {project.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-technologies">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a 
                    href={project.githubLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <FaGithub /> Code
                  </a>
                  <a 
                    href={project.liveLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;