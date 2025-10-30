import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Check, Edit3, Users, Calendar, TrendingUp, ArrowRight } from "lucide-react";
import { scrollToTop } from "@/lib/navigation";
import { AnimatedButton } from "@/components/ui/animated-button";

const Services = () => {
  const services = [
    {
      icon: Edit3,
      title: "LinkedIn Ghostwriting",
      description: "Transform your expertise into engaging LinkedIn content that builds authority and drives engagement.",
      features: [
        "3-5 professional posts per week",
        "Thought leadership content creation",
        "Engagement optimization strategies",
        "Personal voice development",
        "Content performance tracking"
      ],
      pricing: "LinkedIn Top Voice 2024",
      popular: false
    },
    {
      icon: Users,
      title: "Boost Your LinkedIn Presence",
      description: "Build a powerful personal brand that attracts your ideal clients and opportunities.",
      features: [
        "Complete  Profile Audit",
        "LinkedIn profile optimization",
        "Tailored Strategies",
        "Visual Actionable Insights",
        "Trust Building",
      ],
      pricing: "Starting at 2,500 one-time",
      popular: false
    },
    {
      icon: Calendar,
      title: "Content Strategy & Planning",
      description: "Strategic content planning that aligns with your business goals and audience needs.",
      features: [
        "90-day content calendar",
        "Topic research and planning",
        "Content template library",
        "Performance tracking setup",
        "Monthly strategy reviews"
      ],
      pricing: "Ranked 139th in LinkedIn Top 200 Creators in India by Favikon 2024",
      popular: false
    },
    {
      icon: TrendingUp,
      title: "Lead Generation Campaigns",
      description: "Convert your LinkedIn presence into qualified leads and business opportunities.",
      features: [
        "Targeted outreach campaigns",
        "Sales funnel optimization",
        "Lead nurturing sequences",
        "Conversion tracking",
        "Monthly performance reports",
        "Monthly performance reports"
      ],
      pricing: "Starting at $2,000/month",
      popular: false
    }
  ];

  const process = [
    {
      step: "01",
      title: "Discovery Call",
      description: "We'll discuss your goals, current challenges, and desired outcomes to create a customized strategy."
    },
    {
      step: "02",
      title: "Strategy Development",
      description: "I'll create a comprehensive plan tailored to your business objectives and target audience."
    },
    {
      step: "03",
      title: "Implementation",
      description: "We'll execute the strategy with consistent content creation and optimization."
    },
    {
      step: "04",
      title: "Growth & Optimization",
      description: "Continuous monitoring, analysis, and refinement to maximize your results."
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-7xl font-heading font-bold text-primary mb-6">
            LinkedIn Marketing{" "}
            <span className="relative">
              Services
              <span className="absolute bottom-0 left-0 w-full h-1 bg-yellow-primary rounded-full" />
            </span>
          </h1>
          <p className="text-xl text-gray-medium max-w-3xl mx-auto mb-8">
            Comprehensive digital marketing services to help you build authority,
            generate leads, and grow your business through strategic LinkedIn marketing.
          </p>
          {/* <Button variant="cta" size="lg" asChild className="hover:scale-110">
            <a
              href="https://topmate.io/swati_mathur"
              target="_blank"
              rel="noopener noreferrer"
            >Book a Strategy Call</a>
            {/* <Link to="/contact" onClick={scrollToTop}>Book a Strategy Call</Link> */}
          {/* </Button> */}
          <AnimatedButton
            text="Book Strategy Call"
            to="/contact"
            onClick={scrollToTop}
          />
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className={`relative overflow-hidden ${service.popular ? 'ring-2 ring-blue-accent' : ''}`}>
                {service.popular && (
                  <div className="absolute top-4 right-4 bg-blue-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular Services
                  </div>
                )}

                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-yellow rounded-xl flex items-center justify-center">
                      <service.icon className="text-primary" size={24} />
                    </div>
                    <div>
                      <CardTitle className="text-xl text-primary">{service.title}</CardTitle>
                      <p className="text-blue-accent font-semibold">{service.pricing}</p>
                    </div>
                  </div>
                  <p className="text-gray-medium">{service.description}</p>
                </CardHeader>

                <CardContent className="pt-0">
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <Check className="text-blue-accent mt-0.5 flex-shrink-0" size={16} />
                        <span className="text-gray-medium text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button variant="outline" size="lg" className="w-full group" asChild>
                    <a
                      href="https://topmate.io/swati_mathur"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Details
                      <ArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
                    </a>
                  </Button>
                  {/* <Button variant="outline" size="lg" className="w-full group" asChild>
                    <Link to="/contact" onClick={scrollToTop}>
                      Get Started
                      <ArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
                    </Link>
                  </Button> */}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-6xl font-heading font-bold text-primary mb-4">
              How We Work Together
            </h2>
            <p className="text-lg text-gray-medium max-w-2xl mx-auto">
              A proven process to take your LinkedIn presence from zero to industry authority
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-yellow rounded-2xl flex items-center justify-center text-primary font-bold text-xl mx-auto mb-4 shadow-yellow">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-primary mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-medium text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-6xl font-heading font-bold text-primary mb-6">
            Ready to Transform Your LinkedIn Presence?
          </h2>
          <p className="text-lg text-gray-medium mb-8 max-w-2xl mx-auto">
            Let's discuss your goals and create a customized strategy to help you
            build authority and generate leads on LinkedIn.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* <Button variant="cta" size="lg" asChild>
              <Link to="/contact" onClick={scrollToTop}>Book Strategy Call</Link>
            </Button> */}
            <AnimatedButton
              text="Book Strategy Call"
              to="/contact"
              onClick={scrollToTop}
            />

            <Button variant="outline" size="lg" asChild>
              <Link to="/case-studies" onClick={scrollToTop}>View Case Studies</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;