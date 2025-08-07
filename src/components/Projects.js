import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation';
import './Projects.css';

const Projects = () => {
  const [sectionRef, isSectionVisible] = useScrollAnimation();
  const [featuredRef, visibleFeatured] = useStaggeredAnimation(3, 200);
  const [otherRef, visibleOther] = useStaggeredAnimation(3, 150);

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce application built with React, Node.js, and MongoDB. Features include user authentication, product management, shopping cart, and payment integration.",
      technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
      image: "https://via.placeholder.com/400x250/667eea/ffffff?text=E-Commerce+Platform",
      github: "https://github.com/yourusername/ecommerce-platform",
      live: "https://ecommerce-platform-demo.vercel.app",
      featured: true
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      technologies: ["React", "Firebase", "Material-UI", "React DnD"],
      image: "https://via.placeholder.com/400x250/764ba2/ffffff?text=Task+Management",
      github: "https://github.com/yourusername/task-manager",
      live: "https://task-manager-demo.vercel.app",
      featured: true
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "A weather application that displays current weather conditions and forecasts using OpenWeatherMap API with beautiful visualizations.",
      technologies: ["React", "OpenWeatherMap API", "Chart.js", "CSS3"],
      image: "https://via.placeholder.com/400x250/ffd700/333333?text=Weather+Dashboard",
      github: "https://github.com/yourusername/weather-dashboard",
      live: "https://weather-dashboard-demo.vercel.app",
      featured: true
    },
    {
      id: 4,
      title: "Portfolio Website",
      description: "A responsive portfolio website built with React and modern CSS. Features smooth animations and mobile-first design.",
      technologies: ["React", "CSS3", "JavaScript", "Responsive Design"],
      image: "https://via.placeholder.com/400x250/28a745/ffffff?text=Portfolio+Website",
      github: "https://github.com/yourusername/portfolio",
      live: "https://your-portfolio.vercel.app",
      featured: false
    },
    {
      id: 5,
      title: "Blog Platform",
      description: "A content management system for blogs with rich text editor, user authentication, and SEO optimization.",
      technologies: ["React", "Node.js", "PostgreSQL", "Draft.js"],
      image: "https://via.placeholder.com/400x250/dc3545/ffffff?text=Blog+Platform",
      github: "https://github.com/yourusername/blog-platform",
      live: "https://blog-platform-demo.vercel.app",
      featured: false
    },
    {
      id: 6,
      title: "Social Media Dashboard",
      description: "A dashboard for managing social media accounts with analytics, scheduling, and content management features.",
      technologies: ["React", "Node.js", "Socket.io", "Chart.js"],
      image: "https://via.placeholder.com/400x250/17a2b8/ffffff?text=Social+Dashboard",
      github: "https://github.com/yourusername/social-dashboard",
      live: "https://social-dashboard-demo.vercel.app",
      featured: false
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <div 
          ref={sectionRef}
          className={`section-header fade-in ${isSectionVisible ? 'visible' : ''}`}
        >
          <h2>My Projects</h2>
          <p>Some of my recent work</p>
        </div>

        <div className={`featured-projects slide-up ${isSectionVisible ? 'visible delay-200' : ''}`}>
          <h3>Featured Projects</h3>
          <div ref={featuredRef} className="projects-grid">
            {featuredProjects.map((project, index) => (
              <div 
                key={project.id} 
                className={`project-card featured stagger-item ${visibleFeatured.includes(index) ? 'visible' : ''}`}
              >
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <div className="project-overlay">
                    <div className="project-links">
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                        <FontAwesomeIcon icon={faGithub} />
                      </a>
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link">
                        <FontAwesomeIcon icon={faExternalLinkAlt} />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="project-content">
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <div className="project-technologies">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="technology-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`other-projects slide-up ${isSectionVisible ? 'visible delay-400' : ''}`}>
          <h3>Other Projects</h3>
          <div ref={otherRef} className="projects-grid">
            {otherProjects.map((project, index) => (
              <div 
                key={project.id} 
                className={`project-card stagger-item ${visibleOther.includes(index) ? 'visible' : ''}`}
              >
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <div className="project-overlay">
                    <div className="project-links">
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                        <FontAwesomeIcon icon={faGithub} />
                      </a>
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link">
                        <FontAwesomeIcon icon={faExternalLinkAlt} />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="project-content">
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <div className="project-technologies">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="technology-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects; 