'use client'

import { motion } from 'framer-motion'
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiBootstrap,
  SiGit,
  SiGithub,
} from 'react-icons/si'

interface Skill {
  name: string
  icon: React.ComponentType<{ className?: string }>
  level: number
}

const frontendSkills: Skill[] = [
  { name: 'HTML5', icon: SiHtml5, level: 95 },
  { name: 'CSS3', icon: SiCss3, level: 90 },
  { name: 'JavaScript (ES6+)', icon: SiJavascript, level: 85 },
  { name: 'React.js', icon: SiReact, level: 85 },
  { name: 'Next.js', icon: SiNextdotjs, level: 80 },
  { name: 'Tailwind CSS', icon: SiTailwindcss, level: 90 },
  { name: 'Bootstrap', icon: SiBootstrap, level: 85 },
]

const otherSkills = [
  { name: 'Git & GitHub', icon: SiGit },
  { name: 'Responsive Design', icon: SiCss3 },
  { name: 'Basic SEO', icon: SiHtml5 },
  { name: 'API Integration', icon: SiJavascript },
]

export function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section id="skills" className="section-container bg-gray-50 dark:bg-gray-800">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        <motion.h2 variants={itemVariants} className="section-title">
          Skills
        </motion.h2>
        <motion.p variants={itemVariants} className="section-subtitle">
          Technologies and tools I work with
        </motion.p>

        {/* Frontend Skills */}
        <motion.div variants={itemVariants} className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 text-center text-gray-900 dark:text-white">
            Frontend Skills
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {frontendSkills.map((skill, index) => {
              const Icon = skill.icon
              return (
                <motion.div
                  key={skill.name}
                  whileHover={{ scale: 1.05 }}
                  className="card"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <Icon className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                    <h4 className="text-lg font-semibold">{skill.name}</h4>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="bg-primary-600 h-2.5 rounded-full"
                    />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    {skill.level}%
                  </p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Other Skills */}
        <motion.div variants={itemVariants}>
          <h3 className="text-2xl font-semibold mb-8 text-center text-gray-900 dark:text-white">
            Other Skills
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {otherSkills.map((skill) => {
              const Icon = skill.icon
              return (
                <motion.div
                  key={skill.name}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="card text-center"
                >
                  <div className="flex justify-center mb-3">
                    <Icon className="w-10 h-10 text-primary-600 dark:text-primary-400" />
                  </div>
                  <h4 className="font-semibold">{skill.name}</h4>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}


