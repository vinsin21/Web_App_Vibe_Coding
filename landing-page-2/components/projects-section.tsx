"use client"

import { motion } from "framer-motion"

export default function ProjectsSection() {
  const projects = [
    {
      title: "Brand Strategy & Growth",
      description:
        "Complete brand transformation resulting in 300% increase in qualified leads and 150% revenue growth within 12 months.",
      category: "Strategy",
      result: "300% Lead Growth",
    },
    {
      title: "LinkedIn Content Strategy",
      description:
        "Developed comprehensive content strategy that grew executive's LinkedIn following from 5k to 50k in 8 months.",
      category: "Social Media",
      result: "10x Follower Growth",
    },
    {
      title: "Agency Operations Optimization",
      description:
        "Streamlined operations and implemented systems that reduced client delivery time by 40% while improving quality.",
      category: "Operations",
      result: "40% Efficiency Gain",
    },
  ]

  return (
    <section className="min-h-screen bg-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-purple-100/20 rounded-full blur-3xl"></div>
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
            <p className="text-xs text-gray-500 mb-4 tracking-wide">Case studies</p>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-light text-gray-900 leading-none mb-8">
              Recent <span className="text-gray-400">Projects</span>
            </h1>
            <p className="text-gray-600 max-w-2xl leading-relaxed">
              Transforming businesses through strategic consulting, authentic influence, and data-driven growth
              strategies that deliver measurable results.
            </p>
          </motion.div>

          {/* Projects */}
          <div className="space-y-24">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 * index }}
                className="grid md:grid-cols-2 gap-16 items-center"
              >
                <div className={`space-y-6 ${index % 2 === 1 ? "md:order-2" : ""}`}>
                  <p className="text-xs text-gray-500 tracking-wide">{project.category}</p>
                  <h3 className="text-4xl md:text-5xl font-light text-gray-900">{project.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{project.description}</p>
                  <div className="pt-4">
                    <p className="text-2xl font-light text-gray-900">{project.result}</p>
                  </div>
                </div>
                <div className={`${index % 2 === 1 ? "md:order-1" : ""}`}>
                  <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                    <p className="text-gray-400 text-sm">Project Visualization</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </section>
  )
}
