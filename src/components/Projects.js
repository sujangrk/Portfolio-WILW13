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
      title: "Everest-Saloon",
      description: "A college project - Simple salon website with booking functionality, services showcase, and contact information. Features responsive design and modern UI.",
      technologies: ["HTML", "CSS", "JavaScript"],
      image: "/images/projects/everest-saloon.svg",
      github: "https://github.com/sujangrk/Everest-Saloon",
      live: "https://vocal-panda-dfc80e.netlify.app/",
      featured: true
    },
    {
      id: 2,
      title: "Eco-Himalaya",
      description: "A semester project for FrontEnd II - Environmental website showcasing eco-friendly initiatives and sustainable practices in the Himalayan region.",
      technologies: ["HTML", "CSS", "JavaScript"],
      image: "/images/projects/eco-himalaya.png",
      github: "https://github.com/sujangrk/Eco-himalaya",
      live: "#",
      featured: true
    },
    {
      id: 3,
      title: "BooksNepal",
      description: "A collaborative project - Online bookstore platform for Nepali books with user authentication, book catalog, and e-commerce functionality.",
      technologies: ["JavaScript", "CSS", "HTML"],
      image: "/images/projects/books-nepal.jpg",
      github: "https://github.com/Bibek325/booksnepal",
      live: "#",
      featured: true
    },
    {
      id: 4,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      technologies: ["React", "Firebase", "Material-UI", "React DnD"],
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop&crop=center",
      github: "https://github.com/sujangrk/task-manager",
      live: "https://task-manager-demo.vercel.app",
      featured: false
    },
    {
      id: 5,
      title: "Weather Dashboard",
      description: "A weather application that displays current weather conditions and forecasts using OpenWeatherMap API with beautiful visualizations.",
      technologies: ["React", "OpenWeatherMap API", "Chart.js", "CSS3"],
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=400&h=250&fit=crop&crop=center",
      github: "https://github.com/sujangrk/weather-dashboard",
      live: "https://weather-dashboard-demo.vercel.app",
      featured: false
    },
    {
      id: 6,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce application built with React, Node.js, and MongoDB. Features include user authentication, product management, and payment integration.",
      technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop&crop=center",
      github: "https://github.com/sujangrk/ecommerce-platform",
      live: "https://ecommerce-platform-demo.vercel.app",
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