import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaClock, FaCloud, FaCode, FaMobileAlt, FaVrCardboard } from 'react-icons/fa';
import { HiX } from 'react-icons/hi';

const PROJECTS = [
  {
    id: 'nova-ide',
    title: 'NovaCode Cloud IDE',
    category: 'Web',
    summary: 'Low-latency browser-native engineering workspace with real-time multiplayer editing.',
    metrics: '45ms Global Sync',
    icon: FaCode,
  },
  {
    id: 'pulse-pay',
    title: 'PulsePay Mobile Vault',
    category: 'Mobile',
    summary: 'Biometric iOS & Android wealth app handling 2M+ encrypted daily transactions.',
    metrics: '4.9★ App Store',
    icon: FaMobileAlt,
  },
  {
    id: 'aegis-cloud',
    title: 'Aegis Ops Console',
    category: 'Cloud & AI',
    summary: 'Predictive Kubernetes observability and automated anomaly mitigation suite.',
    metrics: '99.98% Uptime',
    icon: FaCloud,
  },
  {
    id: 'chrono-os',
    title: 'Chrono Wearable OS',
    category: 'Mobile',
    summary: 'Minimalist monochrome micro-interface engineered for next-gen smartwatches.',
    metrics: '60fps Native',
    icon: FaClock,
  },
  {
    id: 'vertex-xr',
    title: 'Vertex Spatial XR',
    category: 'XR',
    summary: 'Real-time 3D architectural visualization pipeline for enterprise design teams.',
    metrics: 'Sub-10ms Render',
    icon: FaVrCardboard,
  },
];

const CATEGORIES = ['All', 'Web', 'Mobile', 'Cloud & AI', 'XR'];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-20 sm:py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-3 mb-2">
              <span className="w-8 h-px bg-white/30" />
              <span className="text-xs uppercase tracking-[0.26em] text-[#E5E4E2] font-medium">
                Our Projects
              </span>
              <span className="w-8 h-px bg-white/30" />
            </div>
            <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl font-semibold text-white">
              Ideas We&apos;ve Brought to Life
            </h2>
          </div>

          {/* Interactive Category Filter */}
          <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-[#111111] border border-white/12">
            {CATEGORIES.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer ${
                    active
                      ? 'bg-white text-[#050505]'
                      : 'text-[#A7A9AC] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const Icon = project.icon;
              return (
                <motion.button
                  layout
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  whileHover={{ y: -6 }}
                  className="group text-left rounded-2xl overflow-hidden bg-[#111111] border border-white/12 hover:border-white/45 transition-colors duration-300 cursor-pointer flex flex-col justify-between"
                >
                  <div className="relative h-36 bg-gradient-to-br from-[#1A1A1A] via-[#0E0E0E] to-[#050505] border-b border-white/10 p-4 flex flex-col justify-between overflow-hidden">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#A7A9AC]">
                        {project.category}
                      </span>
                      <Icon className="w-4 h-4 text-[#E5E4E2] group-hover:scale-110 transition-transform" />
                    </div>

                    <div className="mx-auto w-28 h-16 rounded-lg bg-[#050505] border border-white/20 flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.8)] group-hover:border-white/45 transition-colors">
                      <Icon className="w-6 h-6 text-white/80 group-hover:rotate-6 transition-transform duration-300" />
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-white group-hover:text-[#E5E4E2]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#A7A9AC] line-clamp-2 font-light">
                      {project.summary}
                    </p>
                    <span className="mt-3 inline-block text-[10px] uppercase tracking-wider text-white/80 px-2 py-0.5 rounded bg-[#171717] border border-white/10">
                      {project.metrics}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl bg-[#111111] border border-white/20 p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute top-4 right-4 w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#A7A9AC] hover:text-white cursor-pointer"
              >
                <HiX className="w-4 h-4" />
              </button>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#A7A9AC]">
                {selectedProject.category}
              </span>
              <h3 className="font-['Cormorant_Garamond',serif] text-3xl font-semibold text-white mt-1">
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-sm text-[#B8B8B8] leading-relaxed">
                {selectedProject.summary}
              </p>
              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-[#A7A9AC]">Key Benchmark</span>
                <span className="text-white font-semibold">{selectedProject.metrics}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
