'use client'

import { motion } from 'framer-motion'
import { FiBriefcase, FiBook, FiCode } from 'react-icons/fi'

interface ExperienceItem {
  title: string
  company: string
  period: string
  description: string
  icon: React.ComponentType<{ className?: string }>
}

const experiences: ExperienceItem[] = [
  {
    title: 'Frontend Developer',
    company: 'Freelance',
    period: '2023 - Present',
    description:
      'Working on various client projects, building responsive web applications using React, Next.js, and modern CSS frameworks. Collaborating with clients to deliver high-quality solutions.',
    icon: FiBriefcase,
  },
  {
    title: 'Web Development Intern',
    company: 'Tech Company',
    period: '2022 - 2023',
    description:
      'Gained hands-on experience in frontend development, worked on real-world projects, and learned best practices in web development and team collaboration.',
    icon: FiCode,
  },
]

const education = [
  {
    degree: 'Bachelor\'s Degree',
    institution: 'University Name',
    period: '2019 - 2023',
    description: 'Studied Computer Science with focus on web technologies and software development.',
    icon: FiBook,
  },
]

export function Experience() {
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
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section id="experience" className="section-container bg-gray-50 dark:bg-gray-800">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        <motion.h2 variants={itemVariants} className="section-title">
          Experience & Education
        </motion.h2>

        <div className="max-w-4xl mx-auto mt-12">
          {/* Experience */}
          <motion.div variants={itemVariants} className="mb-16">
            <h3 className="text-2xl font-semibold mb-8 text-gray-900 dark:text-white">
              Work Experience
            </h3>
            <div className="space-y-8">
              {experiences.map((exp, index) => {
                const Icon = exp.icon
                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className="card relative pl-12"
                  >
                    <div className="absolute left-0 top-6">
                      <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-full">
                        <Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                      </div>
                    </div>
                    <h4 className="text-xl font-semibold mb-1 text-gray-900 dark:text-white">
                      {exp.title}
                    </h4>
                    <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                      {exp.company}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-500 mb-3">
                      {exp.period}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      {exp.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-semibold mb-8 text-gray-900 dark:text-white">
              Education
            </h3>
            <div className="space-y-8">
              {education.map((edu, index) => {
                const Icon = edu.icon
                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className="card relative pl-12"
                  >
                    <div className="absolute left-0 top-6">
                      <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-full">
                        <Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                      </div>
                    </div>
                    <h4 className="text-xl font-semibold mb-1 text-gray-900 dark:text-white">
                      {edu.degree}
                    </h4>
                    <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-500 mb-3">
                      {edu.period}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      {edu.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}


