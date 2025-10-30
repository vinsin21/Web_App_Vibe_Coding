"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

interface NavigationProps {
  currentSection: string
  onSectionChange: (section: string) => void
}

export default function Navigation({ currentSection, onSectionChange }: NavigationProps) {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 bg-gray-50/80 backdrop-blur-sm"
    >
      {/* Logo */}
      <motion.div
        className="flex items-center space-x-1 cursor-pointer"
        onClick={() => scrollToSection("hero")}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="w-7 h-7 bg-gray-800 rounded-full"></div>
        <div className="w-7 h-7 bg-gray-700 rounded-full"></div>
        <div className="w-7 h-7 bg-gray-600 rounded-full"></div>
      </motion.div>

      {/* Navigation */}
      <nav className="hidden md:flex items-center space-x-8 bg-white/60 backdrop-blur-sm rounded-full px-8 py-3 border border-white/20">
        {[
          { id: "about", label: "About" },
          { id: "services", label: "Services" },
          { id: "work", label: "Work" },
          { id: "process", label: "Process" },
        ].map((item) => (
          <motion.button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {item.label}
          </motion.button>
        ))}
      </nav>

      {/* Contact Button */}
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Button
          onClick={() => scrollToSection("contact")}
          className="bg-gray-800 hover:bg-gray-900 text-white rounded-full px-6 py-2 text-sm"
        >
          Let's Talk
        </Button>
      </motion.div>
    </motion.header>
  )
}
