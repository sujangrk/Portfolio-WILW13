import React from 'react';
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation';
import './About.css';

const About = () => {
  const [sectionRef, isSectionVisible] = useScrollAnimation();
  const [skillsRef, visibleSkills] = useStaggeredAnimation(6, 150);

  const skills = [
    { name: 'React', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'Node.js', level: 80 },
    { name: 'Python', level: 75 },
    { name: 'SQL', level: 85 },
    { name: 'HTML/CSS', level: 90 }
  ];

  return (
    <section id="about" className="about">
      <div className="about-container">
        <div 
          ref={sectionRef}
          className={`section-header slide-down ${isSectionVisible ? 'visible' : ''}`}
        >
          <h2>About Me</h2>
          <p>Get to know me better</p>
        </div>

        <div className="about-content">
          <div className={`about-text slide-left ${isSectionVisible ? 'visible delay-200' : ''}`}>
            <h3>Who I Am</h3>
            <p>
              I'm a passionate Full Stack Developer with a strong foundation in modern web technologies. 
              I love creating user-friendly applications that solve real-world problems and deliver exceptional user experiences.
            </p>
            
            <p>
              With expertise in both frontend and backend development, I enjoy working on projects that 
              challenge me to think creatively and push the boundaries of what's possible on the web.
            </p>

            <h3>My Mission</h3>
            <p>
              To build innovative, scalable, and user-centered digital solutions that make a positive impact 
              on people's lives. I believe in writing clean, maintainable code and staying up-to-date with 
              the latest industry trends and best practices.
            </p>

            <div className={`personal-info scale-in ${isSectionVisible ? 'visible delay-400' : ''}`}>
              <div className="info-item">
                <strong>Name:</strong> Sujan Shrestha
              </div>
              <div className="info-item">
                <strong>Email:</strong> saisujangrk@gmail.com
              </div>
              <div className="info-item">
                <strong>Location:</strong> Toronto, Canada
              </div>
              <div className="info-item">
                <strong>Phone:</strong> +1 4376031676
              </div>
              <div className="info-item">
                <strong>Available:</strong> For new opportunities
              </div>
            </div>
          </div>

          <div className={`skills-section slide-right ${isSectionVisible ? 'visible delay-300' : ''}`}>
            <h3>Technical Skills</h3>
            <div ref={skillsRef} className="skills-grid">
              {skills.map((skill, index) => (
                <div 
                  key={index} 
                  className={`skill-item stagger-item ${visibleSkills.includes(index) ? 'visible' : ''}`}
                >
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div 
                      className={`skill-progress progress-animate ${visibleSkills.includes(index) ? 'visible' : ''}`}
                      style={{ '--progress-width': `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About; 