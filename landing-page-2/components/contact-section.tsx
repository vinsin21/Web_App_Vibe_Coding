"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"

export default function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" ref={ref} className="min-h-screen bg-gray-50 relative overflow-hidden py-24">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl"
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 6,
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
              Let's collaborate
            </motion.p>
            <motion.h1
              className="text-6xl md:text-8xl lg:text-9xl font-light text-gray-900 leading-none mb-8"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Get In <span className="text-gray-400">Touch</span>
            </motion.h1>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 0.2 }}
              className="space-y-8"
            >
              <div className="space-y-6">
                {[
                  { label: "Name", placeholder: "Your full name", type: "text" },
                  { label: "Email", placeholder: "your@email.com", type: "email" },
                  { label: "Project Type", placeholder: "Web Design, Development, Branding...", type: "text" },
                  { label: "Budget Range", placeholder: "$5k - $10k, $10k - $25k...", type: "text" },
                ].map((field, index) => (
                  <motion.div
                    key={field.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  >
                    <label className="text-xs text-gray-500 tracking-wide block mb-2">{field.label}</label>
                    <motion.input
                      type={field.type}
                      className="w-full bg-transparent border-b border-gray-300 py-3 focus:border-gray-900 focus:outline-none transition-colors"
                      placeholder={field.placeholder}
                      whileFocus={{ scale: 1.01 }}
                    />
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <label className="text-xs text-gray-500 tracking-wide block mb-2">Message</label>
                  <motion.textarea
                    rows={4}
                    className="w-full bg-transparent border-b border-gray-300 py-3 focus:border-gray-900 focus:outline-none transition-colors resize-none"
                    placeholder="Tell me about your project..."
                    whileFocus={{ scale: 1.01 }}
                  />
                </motion.div>
              </div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-gray-900 text-white px-8 py-3 rounded-full hover:bg-gray-800 transition-colors">
                  Send Message
                </Button>
              </motion.div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 0.4 }}
              className="space-y-12"
            >
              {[
                {
                  label: "Email",
                  value: "hello@freelancer.com",
                  description: "Response within 24 hours",
                },
                {
                  label: "Phone",
                  value: "+1 (555) 123-4567",
                  description: "Available Mon-Fri, 9AM-6PM EST",
                },
                {
                  label: "Location",
                  value: "New York, NY",
                  description: "Available for remote work worldwide",
                },
              ].map((contact, index) => (
                <motion.div
                  key={contact.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                  whileHover={{ x: 10 }}
                >
                  <p className="text-xs text-gray-500 tracking-wide mb-2">{contact.label}</p>
                  <p className="text-2xl font-light text-gray-900 mb-1">{contact.value}</p>
                  <p className="text-gray-600 text-sm">{contact.description}</p>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="pt-8"
              >
                <p className="text-xs text-gray-500 tracking-wide mb-4">Follow me</p>
                <div className="flex space-x-4">
                  {["LinkedIn", "Twitter", "Dribbble", "GitHub"].map((social, index) => (
                    <motion.button
                      key={social}
                      className="text-gray-600 hover:text-gray-900 transition-colors"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                    >
                      {social}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </main>
    </section>
  )
}
