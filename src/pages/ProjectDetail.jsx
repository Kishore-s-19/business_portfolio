import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles, Layers } from 'lucide-react';
import projects from '../data/projects';
import siteConfig from '../config/siteConfig';
import './ProjectDetail.css';

export default function ProjectDetail() {
  const { slug } = useParams();

  const project = projects.find((p) => p.slug === slug) || projects[0];
  const nextProject = projects.find((p) => p.slug === project.nextSlug) || projects[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!project) {
    return (
      <div className="project-not-found container-wide section-padding">
        <h1 className="font-display">PROJECT NOT FOUND</h1>
        <Link to="/" className="btn-primary font-mono">
          <ArrowLeft size={16} /> RETURN HOME
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      className="project-detail-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Background Ambient Grid */}
      <div className="bg-grid-ambient" />

      {/* Top Breadcrumb & Return Nav */}
      <div className="project-detail-topbar container-wide">
        <Link to="/#work" className="back-link font-mono" data-cursor="BACK">
          <ArrowLeft size={16} />
          <span>BACK TO SELECTED WORK</span>
        </Link>
        <span className="project-meta-pill font-mono">
          [ 0{project.id} // CASE STUDY ]
        </span>
      </div>

      {/* Project Hero Header */}
      <header className="project-hero container-wide">
        <div className="project-hero-meta">
          <span className="label-tag status-active">{project.category}</span>
          <span className="project-year font-mono">DELIVERED {project.year}</span>
        </div>

        <h1 className="project-hero-title font-display">
          {project.title}
        </h1>
        
        <p className="project-hero-tagline font-sans">
          {project.tagline}
        </p>

        {/* Project Metadata Matrix */}
        <div className="project-meta-matrix font-mono">
          <div className="matrix-item">
            <span className="matrix-label">CLIENT / BRAND</span>
            <span className="matrix-val">{project.client}</span>
          </div>
          <div className="matrix-item">
            <span className="matrix-label">ROLE</span>
            <span className="matrix-val">{project.role}</span>
          </div>
          <div className="matrix-item">
            <span className="matrix-label">DELIVERY TIMELINE</span>
            <span className="matrix-val">{project.timeline}</span>
          </div>
          <div className="matrix-item">
            <span className="matrix-label">PRODUCTION STATUS</span>
            <span className="matrix-val text-emerald">LIVE IN PRODUCTION</span>
          </div>
        </div>
      </header>

      {/* Featured Project Visual Banner */}
      <div className="project-detail-banner container-wide">
        <div className="banner-frame">
          <img
            src={project.image}
            alt={project.title}
            className="banner-image"
          />
          <div className="banner-overlay" />
        </div>
      </div>

      {/* 2-Column Problem & Strategic Solution Breakdown */}
      <section className="project-narrative-section container-wide">
        <div className="narrative-split-grid">
          
          {/* Challenge */}
          <div className="narrative-card challenge-card glass-panel">
            <div className="narrative-card-header font-mono">
              <span>01 // THE BUSINESS PROBLEM</span>
            </div>
            <h2 className="narrative-heading font-display">
              What Wasn't Working
            </h2>
            <p className="narrative-text font-sans">
              {project.challenge}
            </p>
          </div>

          {/* Solution */}
          <div className="narrative-card solution-card glass-panel">
            <div className="narrative-card-header font-mono">
              <span>02 // THE STRATEGY & BUILD</span>
            </div>
            <h2 className="narrative-heading font-display">
              What We Engineered
            </h2>
            <p className="narrative-text font-sans">
              {project.solution}
            </p>
          </div>

        </div>
      </section>

      {/* Business Impact & Outcomes */}
      <section className="project-business-impact container-wide">
        <div className="impact-box glass-panel">
          <div className="impact-header-row font-mono">
            <span>03 // QUANTIFIABLE BUSINESS IMPACT</span>
          </div>

          <h3 className="impact-title font-display">THE RESULTS</h3>

          <ul className="impact-points-list font-sans">
            {project.businessImpact && project.businessImpact.map((point, pIdx) => (
              <li key={pIdx}>
                <CheckCircle2 size={18} className="impact-check-icon" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Key Verified Metrics */}
      <section className="project-metrics-section container-wide">
        <div className="metrics-box glass-panel">
          <div className="metrics-header font-mono">
            <span>KEY VERIFIED PERFORMANCE METRICS</span>
          </div>

          <div className="metrics-grid">
            {project.metrics.map((metric, mIdx) => (
              <div key={mIdx} className="metric-stat-item">
                <span className="metric-value font-display">{metric.value}</span>
                <span className="metric-label font-mono">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next Project Action */}
      <section className="next-project-section">
        <div className="container-wide">
          <div className="next-project-banner glass-panel">
            <div className="next-left">
              <span className="next-label font-mono">NEXT CASE STUDY →</span>
              <h3 className="next-title font-display">{nextProject.title}</h3>
              <p className="next-tagline font-sans">{nextProject.tagline}</p>
            </div>
            <Link
              to={`/work/${nextProject.slug}`}
              className="btn-primary next-btn font-mono"
              data-cursor="NEXT"
            >
              <span>VIEW NEXT CASE STUDY</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

    </motion.div>
  );
}
