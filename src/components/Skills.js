import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaNodeJs, FaReact, FaDatabase, FaServer, 
  FaShieldAlt, FaMobileAlt, FaChartLine 
} from 'react-icons/fa';
import { 
  SiJavascript, SiMongodb, SiExpress, SiHtml5, 
  SiCss3, SiGit, SiGithub, SiPostman 
} from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      category: "Backend Development",
      icon: <FaServer />,
      skills: [
        { name: "Node.js", level: 90, icon: <FaNodeJs /> },
        { name: "Express.js", level: 85, icon: <SiExpress /> },
        { name: "MongoDB", level: 80, icon: <SiMongodb /> },
        { name: "REST APIs", level: 88, icon: <FaDatabase /> }
      ]
    },
    {
      category: "Frontend Development",
      icon: <FaReact />,
      skills: [
        { name: "React", level: 85, icon: <FaReact /> },
        { name: "JavaScript", level: 90, icon: <SiJavascript /> },
        { name: "HTML5", level: 95, icon: <SiHtml5 /> },
        { name: "CSS3", level: 88, icon: <SiCss3 /> }
      ]
    },
    {
      category: "Tools & Technologies",
      icon: <FaShieldAlt />,
      skills: [
        { name: "Git & GitHub", level: 85, icon: <SiGithub /> },
        { name: "Postman", level: 80, icon: <SiPostman /> },
        { name: "Responsive Design", level: 90, icon: <FaMobileAlt /> },
        { name: "Health Informatics", level: 75, icon: <FaChartLine /> }
      ]
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-title">
          <h2>Skills & Technologies</h2>
          <p>Combining technical expertise with public health knowledge</p>
        </div>

        <div className="skills-container">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              className="skill-category"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="category-header">
                <div className="category-icon">{category.icon}</div>
                <h3>{category.category}</h3>
              </div>

              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-info">
                      <div className="skill-icon">{skill.icon}</div>
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-progress"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="health-tech-section">
          <h3>Public Health & Technology Integration</h3>
          <div className="health-skills">
            <div className="health-skill">
              <h4>Health Data Analysis</h4>
              <p>Experience with health data visualization and statistical analysis</p>
            </div>
            <div className="health-skill">
              <h4>Healthcare Systems</h4>
              <p>Understanding of healthcare workflows and patient management</p>
            </div>
            <div className="health-skill">
              <h4>Telemedicine Solutions</h4>
              <p>Knowledge of remote healthcare delivery systems</p>
            </div>
            <div className="health-skill">
              <h4>Health Informatics</h4>
              <p>Applying IT solutions to healthcare challenges</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;