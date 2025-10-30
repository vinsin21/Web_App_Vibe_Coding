"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export default function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const services = [
    {
      title: "UI/UX Design",
      description:
        "Creating intuitive and engaging user experiences that convert visitors into customers through strategic design thinking.",
      features: ["User Research", "Wireframing", "Prototyping", "Visual Design"],
      price: "From $2,500",
    },
    {
      title: "Web Development",
      description:
        "Building responsive, fast-loading websites that perform beautifully across all devices and browsers.",
      features: ["Frontend Development", "CMS Integration", "Performance Optimization", "SEO Ready"],
      price: "From $3,500",
    },
    {
      title: "Brand Identity",
      description: "Developing cohesive brand identities that tell your story and resonate with your target audience.",
      features: ["Logo Design", "Brand Guidelines", "Color Palette", "Typography"],
      price: "From $1,800",
    },
  ]

  return (
    <section id="services" ref={ref} className="min-h-screen bg-gray-50 relative overflow-hidden py-24">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/3 w-96 h-96 bg-purple-100/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 8,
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
              What I offer
            </motion.p>
            <motion.h1
              className="text-6xl md:text-8xl lg:text-9xl font-light text-gray-900 leading-none mb-8"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              My <span className="text-gray-400">Services</span>
            </motion.h1>
            <motion.p className="text-gray-600 max-w-2xl leading-relaxed" whileHover={{ scale: 1.01 }}>
              I offer comprehensive digital solutions that help businesses establish a strong online presence and
              achieve their growth objectives.
            </motion.p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: 0.2 * index }}
                className="bg-white/50 backdrop-blur-sm rounded-lg p-8 border border-white/20"
                whileHover={{
                  scale: 1.02,
                  backgroundColor: "rgba(255, 255, 255, 0.8)",
                  y: -5,
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div whileHover={{ scale: 1.05 }} className="mb-6">
                  <h3 className="text-2xl font-light text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                </motion.div>

                <div className="space-y-4 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.4 + index * 0.1 + featureIndex * 0.05 }}
                      className="flex items-center space-x-3"
                    >
                      <motion.div className="w-2 h-2 bg-gray-800 rounded-full" whileHover={{ scale: 1.5 }} />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                <motion.div whileHover={{ scale: 1.05 }} className="pt-4 border-t border-gray-200">
                  <p className="text-lg font-light text-gray-900">{service.price}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </section>
  )
}
