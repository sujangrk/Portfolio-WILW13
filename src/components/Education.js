import { faCalendar, faCertificate, faGraduationCap, faMapMarkerAlt, faTrophy } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation';
import './Education.css';

const Education = () => {
  const [sectionRef, isSectionVisible] = useScrollAnimation();
  const [educationRef, visibleEducation] = useStaggeredAnimation(2, 200);
  const [certRef, visibleCerts] = useStaggeredAnimation(3, 150);

  const education = [
    {
      id: 1,
      degree: "Post Graduate (Full Stack Software Development)",
      institution: "Lambton College",
      location: "Toronto, Canada",
      period: "January 2024 - Present",
      status: "In Progress",
      gpa: "3.8/4.0",
      description: "Comprehensive program covering modern web development technologies, database management, and software engineering principles.",
      coursework: [
        "Advanced JavaScript & React Development",
        "Node.js & Express Backend Development",
        "Database Design & Management (SQL/NoSQL)",
        "Software Engineering & Design Patterns",
        "DevOps & Cloud Computing",
        "Mobile Application Development"
      ],
      achievements: [
        "Dean's List - Fall 2023",
        "Outstanding Project Award for E-commerce Platform",
        "Peer Tutor for JavaScript Programming"
      ]
    },
    {
      id: 2,
      degree: "Bachelor of Science in Computer Science & Information Technology",
      institution: "Tribhuvan University",
      location: "Nepal",
      period: "2017 - 2021",
      status: "Completed",
      gpa: "3.5/4.0",
      description: "Comprehensive undergraduate program covering computer science fundamentals, software engineering, and information technology principles.",
      coursework: [
        "Data Structures & Algorithms",
        "Database Management Systems",
        "Software Engineering",
        "Web Development",
        "Computer Networks",
        "Operating Systems"
      ],
      achievements: [
        "Graduated with Honors",
        "Best Final Project Award",
        "Academic Excellence Award"
      ]
    }
  ];

  const certifications = [
    {
      id: 1,
      name: "React Developer Certification",
      issuer: "Meta",
      date: "2024",
      credentialId: "ABC123XYZ"
    },
    {
      id: 2,
      name: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      date: "2023",
      credentialId: "DEF456ABC"
    },
    {
      id: 3,
      name: "Responsive Web Design",
      issuer: "freeCodeCamp",
      date: "2023",
      credentialId: "GHI789DEF"
    }
  ];

  return (
    <section id="education" className="education">
      <div className="education-container">
        <div 
          ref={sectionRef}
          className={`section-header slide-down ${isSectionVisible ? 'visible' : ''}`}
        >
          <h2>Education & Certifications</h2>
          <p>My academic journey and professional development</p>
        </div>

        <div className="education-content">
          <div className={`education-section slide-left ${isSectionVisible ? 'visible delay-200' : ''}`}>
            <h3>
              <FontAwesomeIcon icon={faGraduationCap} />
              Academic Background
            </h3>
            
            <div ref={educationRef} className="education-list">
              {education.map((edu, index) => (
                <div 
                  key={edu.id} 
                  className={`education-item stagger-item ${visibleEducation.includes(index) ? 'visible' : ''}`}
                >
                  <div className="education-header">
                    <div className="education-main">
                      <h4>{edu.degree}</h4>
                      <h5>{edu.institution}</h5>
                    </div>
                    <div className="education-badge">
                      <span className={`status-badge ${edu.status.toLowerCase().replace(' ', '-')}`}>
                        {edu.status}
                      </span>
                    </div>
                  </div>

                  <div className="education-meta">
                    <div className="meta-item">
                      <FontAwesomeIcon icon={faCalendar} />
                      <span>{edu.period}</span>
                    </div>
                    <div className="meta-item">
                      <FontAwesomeIcon icon={faMapMarkerAlt} />
                      <span>{edu.location}</span>
                    </div>
                    <div className="meta-item">
                      <FontAwesomeIcon icon={faTrophy} />
                      <span>GPA: {edu.gpa}</span>
                    </div>
                  </div>

                  <p className="education-description">{edu.description}</p>

                  <div className="education-details">
                    <div className="coursework">
                      <h6>Key Coursework:</h6>
                      <div className="course-tags">
                        {edu.coursework.map((course, idx) => (
                          <span key={idx} className="course-tag">{course}</span>
                        ))}
                      </div>
                    </div>

                    <div className="achievements">
                      <h6>Achievements:</h6>
                      <ul className="achievement-list">
                        {edu.achievements.map((achievement, idx) => (
                          <li key={idx}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`certifications-section slide-right ${isSectionVisible ? 'visible delay-400' : ''}`}>
            <h3>
              <FontAwesomeIcon icon={faCertificate} />
              Professional Certifications
            </h3>
            
            <div ref={certRef} className="certifications-grid">
              {certifications.map((cert, index) => (
                <div 
                  key={cert.id} 
                  className={`certification-card stagger-item ${visibleCerts.includes(index) ? 'visible' : ''}`}
                >
                  <div className="cert-icon">
                    <FontAwesomeIcon icon={faCertificate} />
                  </div>
                  <div className="cert-content">
                    <h4>{cert.name}</h4>
                    <p className="cert-issuer">{cert.issuer}</p>
                    <p className="cert-date">{cert.date}</p>
                    <p className="cert-credential">ID: {cert.credentialId}</p>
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

export default Education; 