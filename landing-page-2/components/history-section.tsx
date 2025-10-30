"use client"

import { motion } from "framer-motion"

export default function HistorySection() {
  const timeline = [
    {
      year: "2024",
      title: "LinkedIn Top Voice",
      description:
        "Recognized as LinkedIn Top Voice with 100k+ followers, establishing thought leadership in business strategy and growth.",
      milestone: "100k Followers",
    },
    {
      year: "2023",
      title: "Agency Expansion",
      description:
        "Scaled agency operations to serve 50+ clients across various industries, focusing on sustainable growth strategies.",
      milestone: "50+ Clients",
    },
    {
      year: "2022",
      title: "Strategic Pivot",
      description:
        "Transitioned from traditional consulting to influence-driven business model, combining expertise with authentic storytelling.",
      milestone: "Business Model Innovation",
    },
    {
      year: "2021",
      title: "Agency Foundation",
      description:
        "Founded strategic consulting agency with focus on helping businesses build sustainable, wellness-focused growth strategies.",
      milestone: "Company Launch",
    },
  ]

  return (
    <section className="min-h-screen bg-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl"></div>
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
            <p className="text-xs text-gray-500 mb-4 tracking-wide">Our journey</p>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-light text-gray-900 leading-none mb-8">
              Our <span className="text-gray-400">History</span>
            </h1>
          </motion.div>

          {/* Timeline */}
          <div className="space-y-24">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.2 * index }}
                className={`grid md:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? "md:text-right" : ""}`}
              >
                <div className={`space-y-6 ${index % 2 === 1 ? "md:order-2" : ""}`}>
                  <p className="text-xs text-gray-500 tracking-wide">{item.milestone}</p>
                  <div className="flex items-baseline gap-4">
                    <span className="text-6xl md:text-7xl font-light text-gray-400">{item.year}</span>
                    <h3 className="text-3xl md:text-4xl font-light text-gray-900">{item.title}</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed max-w-lg">{item.description}</p>
                </div>
                <div className={`${index % 2 === 1 ? "md:order-1" : ""}`}>
                  <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                    <p className="text-gray-400 text-sm">Milestone Image</p>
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
