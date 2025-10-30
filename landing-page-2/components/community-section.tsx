"use client"

import { motion } from "framer-motion"

export default function CommunitySection() {
  const testimonials = [
    {
      quote:
        "Working with this agency transformed our entire approach to growth. The strategic insights and authentic influence helped us achieve 3x ROI within 6 months.",
      author: "Sarah Chen",
      role: "CEO, TechStart Inc.",
      metric: "300% ROI",
    },
    {
      quote:
        "The LinkedIn strategy completely changed our brand presence. We went from unknown to industry leaders, generating qualified leads daily.",
      author: "Michael Rodriguez",
      role: "Founder, GrowthCo",
      metric: "500% Lead Increase",
    },
    {
      quote:
        "Exceptional strategic thinking combined with practical execution. The team doesn't just consult - they deliver measurable results.",
      author: "Emma Thompson",
      role: "CMO, ScaleUp Ltd.",
      metric: "250% Revenue Growth",
    },
  ]

  return (
    <section className="min-h-screen bg-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-100/20 rounded-full blur-3xl"></div>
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
            <p className="text-xs text-gray-500 mb-4 tracking-wide">What clients say</p>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-light text-gray-900 leading-none mb-8">
              Our <span className="text-gray-400">Community</span>
            </h1>
          </motion.div>

          {/* Testimonials */}
          <div className="grid md:grid-cols-3 gap-16">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 * index }}
                className="space-y-6"
              >
                <p className="text-xs text-gray-500 tracking-wide">{testimonial.metric}</p>
                <blockquote className="text-lg text-gray-700 leading-relaxed">"{testimonial.quote}"</blockquote>
                <div>
                  <p className="font-medium text-gray-900">{testimonial.author}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Community Stats */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-32 text-center"
          >
            <h2 className="text-4xl md:text-6xl font-light text-gray-900 mb-8">
              Join <span className="text-gray-400">100k+</span> Professionals
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed mb-12">
              Connect with a community of ambitious entrepreneurs, business leaders, and growth-focused professionals
              who are building sustainable, successful businesses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gray-900 text-white px-8 py-3 rounded-full hover:bg-gray-800 transition-colors">
                Follow on LinkedIn
              </button>
              <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-full hover:bg-gray-50 transition-colors">
                Join Newsletter
              </button>
            </div>
          </motion.div>
        </div>
      </main>
    </section>
  )
}
