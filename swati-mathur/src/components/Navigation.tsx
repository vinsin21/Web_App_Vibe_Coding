import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logo from "@/assets/images/signature.svg";
import { TopmateButton } from "@/components/ui/topmate-button";


const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    window.scrollTo(0, 0);
    setIsOpen(false);
  };

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/case-studies", label: "Case Studies" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`fixed top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-gray-light transition-all duration-500 ease-smooth ${isScrolled
      ? 'lg:left-1/2 lg:transform lg:-translate-x-1/2 lg:w-[60%] lg:mt-4 lg:rounded-lg lg:shadow-medium lg:border left-0 w-full mt-0'
      : 'left-0 w-full mt-0 rounded-none'
      }`}>
      <div className={`${isScrolled ? 'max-w-none' : 'max-w-7xl'} mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-500`}>
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center h-10 pt-3" onClick={handleNavClick}>
            <img src={logo} alt="Digital Expert Logo" className="h-14 w-auto" />
          </Link>


          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={handleNavClick}
                className={`text-sm font-medium transition-colors duration-200 relative ${isActive(item.href)
                  ? "text-primary"
                  : "text-gray-medium hover:text-primary"
                  }`}
              >
                {item.label}
                {isActive(item.href) && (
                  <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-accent rounded-full" />
                )}
              </Link>
            ))}
            <TopmateButton />

            {/* <Button variant="cta" size="sm" asChild>
              <a
                href="https://topmate.io/swati_mathur"
                target="_blank"
                rel="noopener noreferrer"
              >
                Topmate
              </a>
            </Button> */}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-background border-t border-gray-light">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`block px-3 py-2 text-base font-medium transition-colors duration-200 ${isActive(item.href)
                    ? "text-primary bg-yellow-light/20"
                    : "text-gray-medium hover:text-primary hover:bg-gray-light"
                    }`}
                  onClick={handleNavClick}
                >
                  {item.label}
                </Link>
              ))}
              <div className="px-3 py-2">
                <Button variant="cta" size="sm" className="w-full" asChild>
                  <a
                    href="https://topmate.io/swati_mathur"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Topmate
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;