"use client"

import { motion } from "framer-motion"

export default function ValuesSection() {
  const values = [
    {
      title: "Authentic",
      description: "Building genuine connections and transparent relationships with every client and community member.",
      label: "Core principle",
    },
    {
      title: "Strategic",
      description: "Data-driven decisions combined with creative thinking to deliver measurable business outcomes.",
      label: "Our approach",
    },
    {
      title: "Sustainable",
      description: "Long-term growth strategies that prioritize both business success and personal wellbeing.",
      label: "Growth mindset",
    },
  ]

  return (
    <section className="min-h-screen bg-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl"></div>
      </div>

      <main className="relative z-10 px-8 py-24">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-32"
          >
            <p className="text-xs text-gray-500 mb-4 tracking-wide">What drives us</p>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-light text-gray-900 leading-none mb-8">
              Our <span className="text-gray-400">Values</span>
            </h1>
          </motion.div>

          {/* Values Grid */}
          <div className="grid md:grid-cols-3 gap-16 md:gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 * index }}
                className="space-y-6"
              >
                <p className="text-xs text-gray-500 tracking-wide">{value.label}</p>
                <h3 className="text-4xl md:text-5xl font-light text-gray-900">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-light text-gray-900">100k+</p>
              <p className="text-xs text-gray-500 tracking-wide mt-2">LinkedIn Followers</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-light text-gray-900">50+</p>
              <p className="text-xs text-gray-500 tracking-wide mt-2">Clients Served</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-light text-gray-900">5M+</p>
              <p className="text-xs text-gray-500 tracking-wide mt-2">Content Views</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-light text-gray-900">3x</p>
              <p className="text-xs text-gray-500 tracking-wide mt-2">Average ROI</p>
            </div>
          </motion.div>
        </div>
      </main>
    </section>
  )
}
