import { Link } from "react-router-dom";
import { Linkedin, Twitter, Mail, Youtube, Instagram } from "lucide-react";
import { scrollToTop } from "@/lib/navigation";
import logo from "@/assets/images/signature.svg";

const Footer = () => {
  return (
    <footer className="bg-gradient-subtle border-t border-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" onClick={scrollToTop} className="flex items-center h-10">
              <img src={logo} alt="signature" className="h-14 w-auto" />
            </Link>
            <p className="text-gray-medium max-w-md">
              Helping entrepreneurs and professionals build powerful personal brands on LinkedIn
              that attract their ideal clients and grow their business.
            </p>
            <div className="flex space-x-4 mt-6">
              <a
                href="https://www.linkedin.com/in/smpositivevibes/"
                className="text-gray-medium hover:text-blue-accent transition-colors duration-200"
                aria-label="LinkedIn"
                target="_blank"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://x.com/SMpositivevibes"
                className="text-gray-medium hover:text-blue-accent transition-colors duration-200"
                aria-label="Twitter"
                target="_blank"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://www.youtube.com/@SMPositivevibes"
                className="text-gray-medium hover:text-blue-accent transition-colors duration-200"
                aria-label="Email"
                target="_blank"
              >
                <Youtube size={20} />
              </a>
              <a
                href="https://www.instagram.com/smpositivevibes/"
                className="text-gray-medium hover:text-blue-accent transition-colors duration-200"
                aria-label="Email"
                target="_blank"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-primary mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" onClick={scrollToTop} className="text-gray-medium hover:text-primary transition-colors duration-200">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" onClick={scrollToTop} className="text-gray-medium hover:text-primary transition-colors duration-200">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/case-studies" onClick={scrollToTop} className="text-gray-medium hover:text-primary transition-colors duration-200">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={scrollToTop} className="text-gray-medium hover:text-primary transition-colors duration-200">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-primary mb-4">Services</h3>
            <ul className="space-y-2 text-gray-medium cursor-pointer">
              <li> <Link to="/services" onClick={scrollToTop} className="text-gray-medium hover:text-primary transition-colors duration-200">
                LinkedIn Ghostwriting
              </Link>
              </li>
              <li>
                <Link to="/services" onClick={scrollToTop} className="text-gray-medium hover:text-primary transition-colors duration-200">
                  Personal Branding
                </Link>
              </li>
              <li>
                <Link to="/services" onClick={scrollToTop} className="text-gray-medium hover:text-primary transition-colors duration-200">
                  Content Strategy
                </Link>
              </li>
              <li>
                <Link to="/services" onClick={scrollToTop} className="text-gray-medium hover:text-primary transition-colors duration-200">
                  Lead Generation
                </Link>
              </li>
              {/* <li>LinkedIn Ghostwriting</li>
              <li>Personal Branding</li>
              <li>Content Strategy</li>
              <li>Lead Generation</li> */}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-light mt-8 pt-8 text-center">
          <p className="text-gray-medium">
            © 2024 Digital Expert. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;