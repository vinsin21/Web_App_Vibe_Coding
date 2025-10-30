"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export default function ProcessSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const steps = [
    {
      number: "01",
      title: "Discovery",
      description:
        "Understanding your business goals, target audience, and project requirements through detailed consultation.",
      duration: "1-2 weeks",
    },
    {
      number: "02",
      title: "Strategy",
      description:
        "Developing a comprehensive strategy and project roadmap that aligns with your objectives and timeline.",
      duration: "1 week",
    },
    {
      number: "03",
      title: "Design",
      description:
        "Creating wireframes, prototypes, and visual designs that bring your vision to life with user experience in mind.",
      duration: "2-3 weeks",
    },
    {
      number: "04",
      title: "Development",
      description:
        "Building and coding your project with clean, scalable code and attention to performance and accessibility.",
      duration: "3-4 weeks",
    },
    {
      number: "05",
      title: "Launch",
      description:
        "Testing, optimization, and deployment of your project with ongoing support and maintenance options.",
      duration: "1 week",
    },
  ]

  return (
    <section id="process" ref={ref} className="min-h-screen bg-gray-50 relative overflow-hidden py-24">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/2 left-1/4 w-96 h-96 bg-purple-100/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.4, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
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
              How I work
            </motion.p>
            <motion.h1
              className="text-6xl md:text-8xl lg:text-9xl font-light text-gray-900 leading-none mb-8"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              My <span className="text-gray-400">Process</span>
            </motion.h1>
            <motion.p className="text-gray-600 max-w-2xl leading-relaxed" whileHover={{ scale: 1.01 }}>
              A structured approach that ensures every project is delivered on time, within budget, and exceeds
              expectations.
            </motion.p>
          </motion.div>

          {/* Process Steps */}
          <div className="space-y-16">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 1, delay: 0.2 * index }}
                className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? "lg:text-right" : ""}`}
              >
                <div className={`space-y-6 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-6">
                    <motion.span
                      className="text-6xl md:text-7xl font-light text-gray-300"
                      whileHover={{ color: "#374151" }}
                      transition={{ duration: 0.3 }}
                    >
                      {step.number}
                    </motion.span>
                    <div>
                      <h3 className="text-3xl md:text-4xl font-light text-gray-900 mb-2">{step.title}</h3>
                      <p className="text-xs text-gray-500 tracking-wide">{step.duration}</p>
                    </div>
                  </motion.div>
                  <motion.p className="text-gray-600 leading-relaxed max-w-lg" whileHover={{ scale: 1.01 }}>
                    {step.description}
                  </motion.p>
                </div>

                <motion.div
                  className={`${index % 2 === 1 ? "lg:order-1" : ""}`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                    <motion.div
                      className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center"
                      whileHover={{
                        scale: 1.2,
                        backgroundColor: "#374151",
                      }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <span className="text-2xl font-light text-gray-600">{step.number}</span>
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
