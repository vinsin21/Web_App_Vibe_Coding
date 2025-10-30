"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button" // Assuming Button is available from shadcn/ui

export default function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="hero"
      className="min-h-screen bg-gray-50 relative overflow-hidden flex items-center justify-center pt-2 pb-12 md:pb-24" // Added pb-12 for mobile bottom padding
    >
      {/* Subtle background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-100/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-blue-100/15 rounded-full blur-3xl"
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Main Content */}
      <main className="relative z-10 px-4 sm:px-8 py-12 md:py-24 w-full max-w-7xl mx-auto grid lg:grid-cols-2 items-center gap-12 lg:gap-16">
        {" "}
        {/* Adjusted px, py, and gap for responsiveness */}
        {/* Left Column: Text and CTA */}
        <div className="flex flex-col justify-center text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4 tracking-wide uppercase" // Adjusted font size and margin for mobile
          >
            Your Vision, My Expertise
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light text-gray-900 leading-tight mb-4 sm:mb-6" // Adjusted font size and margin for mobile
          >
            <span className="text-gray-400">Crafting</span> Digital Success, <br className="hidden md:block" />
            One Project at a Time.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 sm:mb-10" // Adjusted font size and margin for mobile
          >
            As a dedicated freelancer, I transform ambitious ideas into captivating digital experiences that drive
            growth and leave a lasting impact. Let's build something remarkable.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4" // Stack buttons on small screens
          >
            <Button
              onClick={scrollToContact}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-6 py-3 text-base sm:text-lg transition-colors" // Adjusted padding and font size
            >
              Start Your Project
            </Button>
            <Button
              variant="outline"
              onClick={() => scrollToContact()}
              className="border-gray-300 text-gray-700 hover:bg-gray-100 rounded-full px-6 py-3 text-base sm:text-lg transition-colors" // Adjusted padding and font size
            >
              Learn More
            </Button>
          </motion.div>
        </div>
        {/* Right Column: Image */}
        <div className="flex justify-center lg:justify-end mt-12 lg:mt-0">
          {" "}
          {/* Added top margin for mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, type: "spring", stiffness: 100 }}
            className="w-full max-w-xs sm:max-w-sm md:max-w-md aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden shadow-xl relative" // Adjusted max-width for mobile
          >
            <img
              src="https://media.licdn.com/dms/image/v2/D5603AQG57nJKG7TeCA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1721634344330?e=1758153600&v=beta&t=Mq46ssdgpDdZpZzEDvevwZ5B1W0y23W-MeC5rgk6Aq0"
              alt="Solopreneur Profile"
              className="w-full h-full object-cover"
            />
            {/* Removed "Your Professional Photo Here" text as an image is provided */}
          </motion.div>
        </div>
      </main>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="w-1 h-3 bg-gray-400 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
