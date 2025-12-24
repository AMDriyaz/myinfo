'use client'

import { motion } from 'framer-motion'
import { FiCode, FiLayers, FiZap } from 'react-icons/fi'

export function About() {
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
    <section id="about" className="section-container bg-white dark:bg-gray-900">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        <motion.h2 variants={itemVariants} className="section-title">
          About Me
        </motion.h2>

        <motion.div
          variants={itemVariants}
          className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 mt-12"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="card text-center"
          >
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-primary-100 dark:bg-primary-900 rounded-full">
                <FiCode className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-2">Frontend Developer</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Skilled in modern frontend technologies and frameworks
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="card text-center"
          >
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-primary-100 dark:bg-primary-900 rounded-full">
                <FiLayers className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-2">Responsive Design</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Creating beautiful and functional user interfaces
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="card text-center"
          >
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-primary-100 dark:bg-primary-900 rounded-full">
                <FiZap className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-2">Performance</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Optimizing applications for speed and efficiency
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="max-w-3xl mx-auto mt-12"
        >
          <div className="card">
            <h3 className="text-2xl font-semibold mb-4">Who I Am</h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              I am a Frontend Developer skilled in HTML, CSS, JavaScript, React, and Next.js. 
              I enjoy creating responsive and interactive web applications that provide excellent 
              user experiences.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              My journey in web development started with a passion for creating beautiful and 
              functional websites. Over time, I've honed my skills in modern JavaScript frameworks 
              and libraries, focusing on building scalable and maintainable code.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              I work with technologies like <strong>HTML5</strong>, <strong>CSS3</strong>, 
              <strong> Tailwind CSS</strong>, <strong>JavaScript (ES6+)</strong>, <strong>React.js</strong>, 
              and <strong>Next.js</strong> to bring ideas to life. I'm always eager to learn new 
              technologies and improve my craft.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}


