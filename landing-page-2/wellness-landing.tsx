"use client"

import { useEffect, useState } from "react"
import Navigation from "./components/navigation"
import HeroSection from "./components/hero-section"
import AboutSection from "./components/about-section"
import ServicesSection from "./components/services-section"
import WorkSection from "./components/work-section"
import ProcessSection from "./components/process-section"
import ContactSection from "./components/contact-section"
import Footer from "./components/footer"

export default function Component() {
  const [mounted, setMounted] = useState(false)
  const [currentSection, setCurrentSection] = useState("home")

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="bg-gray-50">
      {/* Navigation */}
      <Navigation currentSection={currentSection} onSectionChange={setCurrentSection} />

      {/* Sections */}
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WorkSection />
      <ProcessSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
