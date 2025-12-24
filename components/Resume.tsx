'use client'

import { motion } from 'framer-motion'
import { FiDownload, FiFileText } from 'react-icons/fi'

export function Resume() {
  const handleDownload = () => {
    // In a real application, this would download the actual PDF file
    // For now, we'll create a placeholder
    const link = document.createElement('a')
    link.href = '/resume.pdf' // You'll need to add your actual resume PDF
    link.download = 'Mohamed_Riyaz_A_Resume.pdf'
    link.click()
  }

  const handleViewOnline = () => {
    // In a real application, this would open the resume in a new tab
    window.open('/resume.pdf', '_blank')
  }

  return (
    <section id="resume" className="section-container bg-white dark:bg-gray-900">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto text-center"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="card"
        >
          <div className="flex justify-center mb-6">
            <div className="p-6 bg-primary-100 dark:bg-primary-900 rounded-full">
              <FiFileText className="w-16 h-16 text-primary-600 dark:text-primary-400" />
            </div>
          </div>
          <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
            Download My Resume
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Get a copy of my resume to learn more about my experience, skills, and qualifications.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleDownload}
              className="btn-primary flex items-center justify-center gap-2"
            >
              <FiDownload className="w-5 h-5" />
              Download Resume (PDF)
            </button>
            <button
              onClick={handleViewOnline}
              className="btn-secondary flex items-center justify-center gap-2"
            >
              <FiFileText className="w-5 h-5" />
              View Resume Online
            </button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}


