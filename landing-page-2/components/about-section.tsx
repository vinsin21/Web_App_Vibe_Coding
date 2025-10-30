"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const skills = [
    { name: "UI/UX Design", level: 95 },
    { name: "Frontend Development", level: 90 },
    { name: "Brand Strategy", level: 85 },
    { name: "Digital Marketing", level: 80 },
  ]

  return (
    <section id="about" ref={ref} className="min-h-screen bg-gray-50 relative overflow-hidden py-24">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
          }}
          transition={{
            duration: 10,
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
              Who I am
            </motion.p>
            <motion.h1
              className="text-6xl md:text-8xl lg:text-9xl font-light text-gray-900 leading-none mb-8"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              About <span className="text-gray-400">Me</span>
            </motion.h1>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 0.2 }}
              className="space-y-8"
            >
              <motion.p className="text-lg text-gray-700 leading-relaxed" whileHover={{ scale: 1.01 }}>
                I'm a passionate freelancer who believes great design isn't just about aesthetics—it's about creating
                meaningful connections between brands and their audiences.
              </motion.p>

              <motion.p className="text-gray-600 leading-relaxed" whileHover={{ scale: 1.01 }}>
                With over 5 years of experience in digital design and development, I've helped startups and established
                businesses transform their digital presence through strategic design thinking and user-centered
                solutions.
              </motion.p>

              {/* Skills */}
              <div className="space-y-6 pt-8">
                <h3 className="text-2xl font-light text-gray-900">Core Skills</h3>
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
                    className="space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-700">{skill.name}</span>
                      <span className="text-xs text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1">
                      <motion.div
                        className="bg-gray-800 h-1 rounded-full"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1.5, delay: 0.6 + index * 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 0.4 }}
              className="grid grid-cols-2 gap-8"
            >
              {[
                { number: "50+", label: "Projects Completed" },
                { number: "5+", label: "Years Experience" },
                { number: "30+", label: "Happy Clients" },
                { number: "95%", label: "Client Satisfaction" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center p-8 bg-white/50 backdrop-blur-sm rounded-lg border border-white/20"
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: "rgba(255, 255, 255, 0.8)",
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.p
                    className="text-4xl md:text-5xl font-light text-gray-900 mb-2"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      delay: 0.6 + index * 0.1,
                    }}
                  >
                    {stat.number}
                  </motion.p>
                  <p className="text-xs text-gray-500 tracking-wide">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </main>
    </section>
  )
}
