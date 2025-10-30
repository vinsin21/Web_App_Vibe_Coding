// src/components/ServicesPreviewSection.jsx

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Edit3, Users, Calendar, TrendingUp, Zap } from "lucide-react";
import { scrollToTop } from "@/lib/navigation"; // Assuming you have this helper
import { Button } from "../ui/button";
import { AnimatedButton } from "../ui/animated-button";

// Your services data remains the same
const services = [
  {
    icon: Edit3,
    title: "LinkedIn Ghostwriting",
    description: "Transform your thoughts into engaging LinkedIn posts that build authority and drive engagement.",
    features: ["3-5 posts per week", "Thought leadership content", "Engagement optimization"]
  },
  {
    icon: Users,
    title: "Personal Branding",
    description: "Build a powerful personal brand that attracts your ideal clients and opportunities.",
    features: ["Brand strategy", "Profile optimization", "Content pillars"]
  },
  {
    icon: Calendar,
    title: "Content Strategy",
    description: "Strategic content planning that aligns with your business goals and audience needs.",
    features: ["Content calendar", "Topic research", "Performance tracking"]
  },
  {
    icon: TrendingUp,
    title: "Lead Generation",
    description: "Convert your LinkedIn presence into qualified leads and business opportunities.",
    features: ["Outreach campaigns", "Funnel optimization", "Conversion tracking"]
  }
];

const ServicesPreviewSection = () => {
  // Animation variants for Framer Motion
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // This creates the staggered effect for the cards
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="relative bg-gradient-to-br from-gray-50 via-white to-yellow-50/20 py-24 overflow-hidden">
      {/* Background decorative elements - styled with your yellow theme */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-200/50 rounded-full opacity-50 animate-blob"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-yellow-300/50 rounded-full opacity-60 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-yellow-400/50 rounded-full opacity-50 animate-blob animation-delay-4000"></div>
        <div className="absolute bottom-32 right-1/3 w-24 h-24 bg-yellow-200/50 rounded-full opacity-40 animate-blob"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={headerVariants}
        >
          <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Zap className="w-4 h-4" />
            Core Services
          </div>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-primary mb-6 leading-tight">
            How I Help You{" "}
            <span className="relative text-yellow-primary">
              Grow
              {/* This replaces your simple underline with the animated one */}
              <span className="absolute -bottom-2 left-0 right-0 h-2 bg-yellow-200 rounded-full" />
            </span>
          </h2>
          <p className="text-lg text-gray-medium max-w-3xl mx-auto leading-relaxed">
            From strategy to execution, I provide comprehensive digital marketing services to help you build authority and generate leads on LinkedIn.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }} // Animation triggers when 20% of the grid is visible
          variants={containerVariants}
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              className="group relative bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-soft hover:shadow-xl transition-all duration-500 transform hover:-translate-y-3 hover:rotate-[-1deg]"
              variants={itemVariants}
            >
              {/* Animated border effect on hover */}
              <div className="absolute -inset-px bg-gradient-to-r from-yellow-primary via-yellow-400 to-yellow-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 bg-white/60 backdrop-blur-sm rounded-2xl"></div>

              <div className="relative z-10 text-center">
                {/* Icon container */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 mx-auto bg-gradient-yellow rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg">
                    <service.icon size={32} className="transform group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  {/* Floating particles on hover */}
                  <div className="absolute -top-2 -right-2 w-3 h-3 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-500"></div>
                </div>

                <h3 className="font-semibold text-2xl mb-3 text-primary group-hover:text-yellow-600 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-medium leading-relaxed mb-4 group-hover:text-gray-700 transition-colors duration-300">
                  {service.description}
                </p>

                {/* The feature list now appears on hover, replacing the "Learn More" button */}
                <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  <ul className="space-y-2 text-left inline-block">
                    {service.features.map((feature) => (
                      <li key={feature} className="text-sm text-gray-medium flex items-center">
                        <span className="w-1.5 h-1.5 bg-blue-accent rounded-full mr-3 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {/* Your button component might use `asChild` or just a `className` */}
          {/* <Link
            to="/services"
            onClick={scrollToTop}
            className="group inline-flex items-center justify-center bg-gradient-to-r from-yellow-primary to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-primary font-bold px-10 py-4 text-lg rounded-md shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            View All Services
            <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" />
          </Link> */}
          <AnimatedButton
            text="Work With Me"
            to="/contact"
            onClick={scrollToTop}
          />

          {/* <Button variant="cta" size="lg" asChild>
            <Link to="/contact" onClick={scrollToTop} className="group">
              Work With Me
              <ArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </Button> */}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesPreviewSection;