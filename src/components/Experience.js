import { faBriefcase, faCalendar, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation';
import './Experience.css';

const Experience = () => {
  const [sectionRef, isSectionVisible] = useScrollAnimation();
  const [timelineRef, visibleExperiences] = useStaggeredAnimation(3, 300);

  const experiences = [
    {
      id: 1,
      title: "Full Stack Developer Intern",
      company: "Velocity Matrix",
      location: "Your City, Country",
      period: "Jan 2024 - Present",
      type: "Internship",
      description: [
        "Developed and maintained full-stack web applications using React, Node.js, and MongoDB",
        "Collaborated with cross-functional teams to deliver high-quality software solutions",
        "Implemented responsive UI components and optimized application performance",
        "Participated in code reviews and followed best practices for software development",
        "Gained hands-on experience with version control, testing, and deployment processes"
      ],
      technologies: ["React", "Node.js", "MongoDB", "Express", "JavaScript", "HTML/CSS"]
    },
    {
      id: 2,
      title: "Junior Web Developer",
      company: "Tech Solutions Inc.",
      location: "Your City, Country",
      period: "Sep 2023 - Dec 2023",
      type: "Part-time",
      description: [
        "Assisted in developing responsive websites for small business clients",
        "Worked with HTML, CSS, and JavaScript to create interactive web pages",
        "Collaborated with designers to implement pixel-perfect UI designs",
        "Performed website maintenance and bug fixes",
        "Learned modern development tools and frameworks"
      ],
      technologies: ["HTML", "CSS", "JavaScript", "WordPress", "Figma"]
    },
    {
      id: 3,
      title: "Frontend Developer Intern",
      company: "Digital Agency Co.",
      location: "Your City, Country",
      period: "Jun 2023 - Aug 2023",
      type: "Internship",
      description: [
        "Built responsive web components using React and modern CSS",
        "Integrated APIs and third-party services into web applications",
        "Optimized website performance and improved user experience",
        "Participated in daily standups and agile development processes",
        "Created documentation for code and development processes"
      ],
      technologies: ["React", "CSS3", "REST APIs", "Git", "Webpack"]
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="experience-container">
        <div 
          ref={sectionRef}
          className={`section-header slide-down ${isSectionVisible ? 'visible' : ''}`}
        >
          <h2>Work Experience</h2>
          <p>My professional journey and key accomplishments</p>
        </div>

        <div 
          ref={timelineRef}
          className={`experience-timeline fade-in ${isSectionVisible ? 'visible delay-200' : ''}`}
        >
          {experiences.map((exp, index) => (
            <div 
              key={exp.id} 
              className={`experience-item ${index % 2 === 0 ? 'left' : 'right'} stagger-item ${visibleExperiences.includes(index) ? 'visible' : ''}`}
            >
              <div className="experience-content">
                <div className="experience-header">
                  <div className="experience-title-section">
                    <h3>{exp.title}</h3>
                    <h4>{exp.company}</h4>
                  </div>
                  <div className="experience-badge">
                    <span className={`badge ${exp.type.toLowerCase()}`}>{exp.type}</span>
                  </div>
                </div>
                
                <div className="experience-meta">
                  <div className="meta-item">
                    <FontAwesomeIcon icon={faCalendar} />
                    <span>{exp.period}</span>
                  </div>
                  <div className="meta-item">
                    <FontAwesomeIcon icon={faMapMarkerAlt} />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <ul className="experience-description">
                  {exp.description.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>

                <div className="experience-technologies">
                  <h5>Technologies Used:</h5>
                  <div className="tech-tags">
                    {exp.technologies.map((tech, idx) => (
                      <span key={idx} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="experience-icon">
                <FontAwesomeIcon icon={faBriefcase} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience; 