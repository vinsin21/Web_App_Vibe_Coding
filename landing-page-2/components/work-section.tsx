"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export default function WorkSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const projects = [
    {
      title: "E-commerce Platform",
      category: "Web Development",
      description: "Complete redesign and development of an e-commerce platform that increased conversions by 150%.",
      tags: ["React", "Node.js", "Stripe", "MongoDB"],
      result: "150% Conversion Increase",
    },
    {
      title: "SaaS Dashboard",
      category: "UI/UX Design",
      description: "Intuitive dashboard design for a B2B SaaS platform serving 10,000+ users daily.",
      tags: ["Figma", "React", "TypeScript", "Analytics"],
      result: "40% User Engagement",
    },
    {
      title: "Brand Identity System",
      category: "Branding",
      description: "Complete brand identity for a tech startup including logo, guidelines, and marketing materials.",
      tags: ["Illustrator", "Brand Strategy", "Print Design", "Digital Assets"],
      result: "200% Brand Recognition",
    },
  ]

  return (
    <section id="work" ref={ref} className="min-h-screen bg-gray-50 relative overflow-hidden py-24">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [-20, 20, -20],
          }}
          transition={{
            duration: 12,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      <main className="relative z-10 px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1 }}
            className="mb-32"
          >
            <motion.p
              className="text-xs text-gray-500 mb-4 tracking-wide"
              whileHover={{ letterSpacing: "0.2em" }}
              transition={{ duration: 0.3 }}
            >
              Selected projects
            </motion.p>
            <motion.h1
              className="text-6xl md:text-8xl lg:text-9xl font-light text-gray-900 leading-none mb-8"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Recent <span className="text-gray-400">Work</span>
            </motion.h1>
          </motion.div>

          {/* Projects */}
          <div className="space-y-32">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 100 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: 0.3 * index }}
                className="grid lg:grid-cols-2 gap-16 items-center"
              >
                <div className={`space-y-8 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <motion.div whileHover={{ x: 10 }} transition={{ type: "spring", stiffness: 300 }}>
                    <p className="text-xs text-gray-500 tracking-wide mb-2">{project.category}</p>
                    <h3 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">{project.title}</h3>
                    <p className="text-gray-600 leading-relaxed mb-6">{project.description}</p>
                  </motion.div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tagIndex) => (
                      <motion.span
                        key={tag}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.5, delay: 0.5 + index * 0.1 + tagIndex * 0.05 }}
                        className="px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded-full"
                        whileHover={{ scale: 1.1, backgroundColor: "#374151", color: "#ffffff" }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>

                  <motion.div whileHover={{ scale: 1.05 }} className="pt-4">
                    <p className="text-2xl font-light text-gray-900">{project.result}</p>
                  </motion.div>
                </div>

                <motion.div
                  className={`${index % 2 === 1 ? "lg:order-1" : ""}`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                    <motion.div
                      className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-full h-full flex items-center justify-center">
                        <p className="text-gray-400 text-sm">Project Preview</p>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </section>
  )
}
