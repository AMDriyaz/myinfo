'use client'

import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiGlobe } from 'react-icons/fi'

const socialLinks = [
  {
    name: 'GitHub',
    icon: FiGithub,
    href: 'https://github.com/mohamedriyaz',
  },
  {
    name: 'LinkedIn',
    icon: FiLinkedin,
    href: 'https://linkedin.com/in/mohamedriyaz',
  },
  {
    name: 'Portfolio',
    icon: FiGlobe,
    href: '#',
  },
  {
    name: 'Email',
    icon: FiMail,
    href: 'mailto:mohamedriyaz@example.com',
  },
]

export function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-8">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 bg-gray-800 dark:bg-gray-900 rounded-full hover:bg-primary-600 transition-colors"
                  aria-label={social.name}
                >
                  <Icon className="w-6 h-6" />
                </motion.a>
              )
            })}
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400 mb-2">
              © 2025 Mohamed Riyaz A. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm">
              Built with React / Next.js
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}


