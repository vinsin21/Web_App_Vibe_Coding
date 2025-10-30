import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import { scrollToTop } from "@/lib/navigation";
import logo from "@/assets/images/signature.svg";
import { AnimatedButton } from "../ui/animated-button";

const HeroSection = () => {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background decorative elements */}
      {/* <div className="absolute top-20 right-10 w-32 h-32 bg-yellow-light rounded-full opacity-50" />
      <div className="absolute bottom-20 left-10 w-24 h-24 bg-blue-light rounded-full opacity-30" /> */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-yellow-light rounded-full opacity-50 animate-float animation-delay-2000" />

      <div className="absolute bottom-20 left-10 w-24 h-24 bg-blue-light rounded-full opacity-30 animate-float animation-delay-2000" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="flex items-center space-x-2 text-blue-accent">
              <Sparkles size={20} />
              <span className="text-base font-medium">Followed by 95K+ on LinkedIn</span>
            </div>

            <div className="space-y-6">
              <h1 className="text-4xl lg:text-7xl font-heading font-bold text-primary leading-tight">
                Hey Friends{" "}
                <span className="inline-block">👋</span>
              </h1>

              <div className="text-lg lg:text-xl text-gray-medium space-y-4">
                <p>
                  I'm a <span className="text-primary font-semibold relative">
                    Digital Marketing Expert
                    <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-accent rounded-full opacity-50" />
                  </span>,
                  LinkedIn Ghostwriter, and Personal Brand Strategist helping entrepreneurs
                  scale their businesses through powerful content and lead generation.
                </p>

                {/* <p>
                  Each week, I help 100+ professionals build their personal brands,
                  create engaging content, and generate qualified leads through strategic
                  LinkedIn marketing and copywriting.
                </p> */}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              {/* <Button variant="cta" size="lg" asChild>
                <Link to="/contact" onClick={scrollToTop} className="group">
                  Work With Me
                  <ArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </Button> */}
              <AnimatedButton
                text="Work With Me"
                to="/contact"
                onClick={scrollToTop}
              />

              <Button variant="outline" size="lg" asChild>
                <Link to="/services" onClick={scrollToTop}>View Services</Link>
              </Button>
            </div>
          </div>

          {/* Image */}
          {/* <div className="relative">
            <div className="relative z-10">
              <div className="w-96 h-96 mx-auto rounded-full overflow-hidden shadow-medium">
                <img
                  src="https://media.licdn.com/dms/image/v2/C4D03AQFG0rF77LZ2Dg/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1628251627233?e=1756339200&v=beta&t=EcC7qXWf7ewpgs4uvfHvJZ--7a3X4jd4InOxanf52Lk"
                  alt="Digital Marketing Expert"
                  className="w-full h-full object-cover"

                />


              </div>

              <img src={logo} alt="signature" className="h-52 w-auto -rotate-12" />

            </div> */}

          {/* Decorative circle behind image */}
          {/* <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-yellow rounded-full opacity-20 -z-10 "  />
          </div> */}
          <div className="relative">
            <div className="relative z-10">
              {/* Profile Image */}
              <div className="w-72 h-72 sm:w-96 sm:h-96 mx-auto rounded-full overflow-hidden shadow-medium">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Digital Marketing Expert"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Signature Image */}
              <img
                src={logo}
                alt="signature"
                className="h-32 w-auto sm:h-52 sm:w-auto -rotate-12 mt-4 sm:mt-0"  // Reduced size and adjusted margin for small screens
              />
            </div>

            {/* Decorative circle behind image */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-96 sm:h-96 bg-gradient-yellow rounded-full opacity-20 -z-10" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
