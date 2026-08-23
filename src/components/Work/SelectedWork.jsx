import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import projects from '../../data/projects';
import ProjectCard from '../ProjectCard/ProjectCard';
import './SelectedWork.css';

export default function SelectedWork() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { label: 'ALL WORK', value: 'all' },
    { label: 'AI & AUTOMATION', value: 'ai' },
    { label: 'BRAND WEBSITES', value: 'creative' },
    { label: 'COMMERCE', value: 'commerce' }
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.filterCategory === activeFilter);

  return (
    <section id="work" className="selected-work-section section-padding">
      <div className="container-wide">
        
        {/* Section Header */}
        <div className="work-section-header">
          <div>
            <span className="label-tag">[ 02 / SELECTED WORK ]</span>
            <h2 className="work-heading font-display">
              DIGITAL PRODUCTS & EXPERIENCES BUILT FOR BUSINESSES.
            </h2>
            <p className="work-subtitle font-sans">
              Each project is built with direct founder collaboration, focused on solving a concrete problem and driving commercial impact.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="work-filters-wrap">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`filter-btn font-mono ${
                  activeFilter === filter.value ? 'is-active' : ''
                }`}
                data-cursor="FILTER"
              >
                {filter.label}
                {activeFilter === filter.value && (
                  <motion.div
                    layoutId="activeFilterPill"
                    className="active-filter-bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Gallery Grid */}
        <motion.div layout className="editorial-gallery-grid">
          <AnimatePresence>
            {filteredProjects.map((project, idx) => {
              let gridSpanClass = 'grid-span-full';
              if (activeFilter === 'all') {
                if (project.id === 1) gridSpanClass = 'grid-span-full';
                else if (project.id === 2) gridSpanClass = 'grid-span-col-left';
                else if (project.id === 3) gridSpanClass = 'grid-span-col-right';
                else if (project.id === 4) gridSpanClass = 'grid-span-panoramic';
                else if (project.id === 5) gridSpanClass = 'grid-span-split';
              }

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className={`gallery-item ${gridSpanClass}`}
                >
                  <ProjectCard project={project} index={idx} />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Footer Note */}
        <div className="work-footer-note font-mono">
          <span>* BESPOKE CODEBASES ENGINEERED FOR MAXIMUM RELIABILITY & SPEED</span>
          <span>[ ALL CASE STUDIES LIVE IN PRODUCTION ]</span>
        </div>

      </div>
    </section>
  );
}
