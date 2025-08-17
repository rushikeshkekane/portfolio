// components/Projects.jsx
import { motion } from 'framer-motion';
import './Projects.css';

const projectData = [
  {
    id: 1,
    title: 'NewsMonkey - Daily Top Headlines',
    description: 'A responsive news app delivering real-time top headlines using React, Tailwind CSS, and Framer Motion.',
    link: 'https://github.com/rushikeshkekane/NewsMonkey',
  },
  {
    id: 2,
    title: 'E-commerce Web App',
    description: 'A mobile-first store app built with React and Firebase, featuring real-time inventory and secure checkout.',
    link: 'https://github.com/rushikeshkekane/Mobile-E-Commerce-Application',
  },
  {
    id: 3,
    title: 'Healthcare Dashboard',
    description: 'A powerful hospital dashboard for patient records, appointments, and analytics with secure login.',
    link: 'https://github.com/rushikeshkekane/Healthcare-Dashboard',
  },
  {
    id: 4,
    title: 'Online Subjective Answer Verifier',
    description: 'An AI-powered platform evaluating student answers in real-time with dynamic scoring and analytics.',
    link: 'https://github.com/rushikeshkekane/Subjective-analysis',
  },
  {
    id: 5,
    title: 'Diet & Workout Recommendation System',
    description: 'A personalized React + Vite platform suggesting balanced diets and workout plans using user profiles and goals.',
    link: 'https://github.com/rushikeshkekane/Diet-Workout-',
  },
];

export default function Projects() {
  return (
    <section className="projects">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        🚀 Our Projects
      </motion.h2>
      <div className="projects-grid">
        {projectData.map((project, index) => (
          <motion.div
            className="project-card"
            key={project.id}
            whileHover={{ scale: 1.06, rotate: 0.5 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.5 }}
          >
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <a href={project.link} className="project-link" target="_blank" rel="noopener noreferrer">
              → View Project
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
