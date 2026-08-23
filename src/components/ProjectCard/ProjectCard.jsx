import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import './ProjectCard.css';

export default function ProjectCard({ project, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const layoutClass = `card-layout-${project.layout || 'standard'}`;

  return (
    <div
      className={`editorial-project-card ${layoutClass}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link
        to={`/work/${project.slug}`}
        className="project-card-link"
        data-cursor="VIEW"
        data-cursor-variant="project"
      >
        {/* Visual Showcase Container */}
        <div className="project-visual-wrapper">
          <div className="project-image-scaler">
            <img
              src={project.image}
              alt={project.title}
              className="project-image"
              loading="lazy"
            />
          </div>

          {/* Ambient Overlay */}
          <div className="project-visual-overlay" />

          {/* Floating Category & Year */}
          <div className="project-floating-meta">
            <span className="project-index-pill font-mono">
              [ 0{project.id} // CASE STUDY ]
            </span>
            <span className="project-category-pill font-mono">
              {project.category}
            </span>
          </div>

          {/* Hover Floating Action */}
          <div className={`project-hover-badge ${isHovered ? 'is-active' : ''}`}>
            <span className="hover-badge-text font-mono">VIEW CASE STUDY</span>
            <ArrowRight size={16} className="hover-badge-icon" />
          </div>
        </div>

        {/* Project Details Matrix */}
        <div className="project-details-row">
          <div className="project-title-group">
            <h3 className="project-card-title font-display">
              {project.title}
            </h3>
            <p className="project-card-tagline font-sans">
              {project.tagline}
            </p>
          </div>

          {/* Client & View Action */}
          <div className="project-action-group font-mono">
            <span className="project-view-link">
              <span>VIEW CASE STUDY</span>
              <ArrowUpRight size={16} className="view-arrow" />
            </span>
            <div className="project-client-name">
              CLIENT: {project.client}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
