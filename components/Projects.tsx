'use client'

import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub, FiShield, FiBox } from 'react-icons/fi'
import { SiNextdotjs, SiTailwindcss } from 'react-icons/si'

interface Project {
  name: string
  description: string
  technologies: string[]
  demoLink: string
  githubLink: string
  icon: React.ComponentType<{ className?: string }>
}

const projects: Project[] = [
  {
    name: 'Console Error Finder Tool',
    description:
      'A powerful Next.js application that helps developers identify and debug console errors efficiently. Features real-time error detection and detailed error reporting.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    demoLink: '#',
    githubLink: '#',
    icon: SiNextdotjs,
  },
  {
    name: '3D Fabric Cube',
    description:
      'An interactive 3D visualization built with Three.js. Features smooth animations, realistic fabric textures, and responsive controls for an immersive experience.',
    technologies: ['Three.js', 'JavaScript', 'WebGL', 'HTML5'],
    demoLink: '#',
    githubLink: '#',
    icon: FiBox,
  },
  {
    name: 'E-commerce UI',
    description:
      'A modern e-commerce interface built with Tailwind CSS and Next.js. Features product listings, shopping cart, and responsive design for all devices.',
    technologies: ['Next.js', 'Tailwind CSS', 'React', 'TypeScript'],
    demoLink: '#',
    githubLink: '#',
    icon: SiTailwindcss,
  },
  {
    name: 'Admin Panel',
    description:
      'A secure admin dashboard with JWT authentication. Features user management, data visualization, and role-based access control.',
    technologies: ['Next.js', 'JWT', 'React', 'TypeScript', 'Tailwind CSS'],
    demoLink: '#',
    githubLink: '#',
    icon: FiShield,
  },
]

export function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section id="projects" className="section-container bg-white dark:bg-gray-900">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        <motion.h2 variants={itemVariants} className="section-title">
          Projects
        </motion.h2>
        <motion.p variants={itemVariants} className="section-subtitle">
          Here are some of my recent projects
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {projects.map((project, index) => {
            const Icon = project.icon
            return (
              <motion.div
                key={project.name}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="card group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-lg group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold mb-2 text-gray-900 dark:text-white">
                      {project.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold transition-colors"
                  >
                    <FiExternalLink className="w-5 h-5" />
                    Live Demo
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-semibold transition-colors"
                  >
                    <FiGithub className="w-5 h-5" />
                    GitHub Code
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}

