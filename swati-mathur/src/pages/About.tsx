import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Award, BookOpen, Users, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import { scrollToTop } from "@/lib/navigation";
import { AnimatedButton } from "@/components/ui/animated-button";
{/* <AboutLeft scrollToTop={scrollToTop} /> */ }
import { AboutLeft } from "@/components/ui/about-left";
import { AboutHero } from "@/components/ui/AboutHero";



const About = () => {
  const milestones = [
    {
      year: "2019",
      title: "Started Digital Marketing Journey",
      description: "Began helping small businesses with their online presence"
    },
    {
      year: "2021",
      title: "Reached 50K LinkedIn Followers",
      description: "Built a strong personal brand and thought leadership presence"
    },
    {
      year: "2022",
      title: "Launched Agency Services",
      description: "Started offering comprehensive LinkedIn and content marketing services"
    },
    {
      year: "2024",
      title: "100K+ Community",
      description: "Grew to serve over 100,000 followers and 200+ successful client campaigns"
    }
  ];

  const achievements = [
    {
      icon: Users,
      metric: "95K+",
      label: "LinkedIn Followers"
    },
    {
      icon: TrendingUp,
      metric: "200+",
      label: "Successful Campaigns"
    },
    {
      icon: Award,
      metric: "4.9/5",
      label: "Client Rating"
    },
    {
      icon: BookOpen,
      metric: "50+",
      label: "Case Studies"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <AboutHero />
      {/* <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl lg:text-5xl font-heading font-bold text-primary mb-6">
                  Hey, I'm{" "}
                  <span className="relative">
                    Swati Mathur
                    <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-accent rounded-full" />
                  </span>
                </h1>

                <div className="text-lg text-gray-medium space-y-4">
                  <p className="mt-4">
                    Trusted by 100K+ across platforms — here’s why people work with me:
                  </p>

                  <ul className="list-disc list-inside space-y-1">
                    <li>LinkedIn Top Voice 2024</li>
                    <li>MBA Gold Medalist (2019)</li>
                    <li>Top 1% on Topmate</li>
                    <li>30+ brand collaborations</li>
                    <li>Featured in 2 e-magazines</li>
                    <li>Ranked #139 in India’s Top 200 LinkedIn Creators (Favikon, 2024)</li>
                  </ul>

                  <p className="mt-4">
                    <strong>Let’s build your brand. → smpositivevibesofficial@gmail.com</strong>
                  </p>
                </div>



              </div>

              <Button variant="outline" size="lg" asChild>
                <Link to="/contact" onClick={scrollToTop} className="group">
                  Read My Full Story
                  <ArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </Button>
            </div>



            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img
                    src="https://media.licdn.com/dms/image/v2/C4D03AQFG0rF77LZ2Dg/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1628251627233?e=1757548800&v=beta&t=TzAlW7OJSG3CKZGl9mZC1RUNcfQvJPZfzpbuLXXBy2o"
                    alt="Alex presenting"
                    className="w-full h-48 object-cover rounded-2xl shadow-medium"
                  />
                  <img
                    src="https://topmate.io/cdn-cgi/image/width=640,quality=90/https://topmate-staging.s3.amazonaws.com/uVNMw7iHWxqX6Wwf7eusRR.png"
                    alt="Working on laptop"
                    className="w-full h-32 object-cover rounded-2xl shadow-medium"
                  />
                </div>
                <div className="space-y-4 mt-8">
                  <img
                    src="https://pbs.twimg.com/profile_banners/1334002269415727104/1742543064/1080x360"
                    alt="Creative thinking"
                    className="w-full h-32 object-cover rounded-2xl shadow-medium"
                  />
                  <img
                    src="https://media.licdn.com/dms/image/v2/D5622AQHituhib46dmw/feedshare-shrink_480/B56ZiEdn5kG0Ac-/0/1754569015566?e=1757548800&v=beta&t=zCOAmg8OXv_MprPQ1BfciumIdbTl6QBiZhAUMih-tLo"
                    alt="Team collaboration"
                    className="w-full h-48 object-cover rounded-2xl shadow-medium"
                  />
                </div>
              </div>


              <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-light rounded-full opacity-30" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-light rounded-full opacity-40" />
            </div>
          </div>
        </div>
      </section> */}


      {/* Achievements */}
      <section className="py-16 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-soft mb-4">
                  <achievement.icon className="text-blue-accent" size={28} />
                </div>
                <div className="text-2xl lg:text-3xl font-bold text-primary mb-1">
                  {achievement.metric}
                </div>
                <div className="text-sm text-gray-medium">
                  {achievement.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-6xl font-heading font-bold text-primary mb-4">
              My Journey
            </h2>
            <p className="text-lg text-gray-medium">
              Key milestones in building a successful digital marketing business
            </p>
          </div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-yellow rounded-2xl flex items-center justify-center text-primary font-bold shadow-yellow">
                    {milestone.year}
                  </div>
                </div>
                <div className="flex-grow bg-white rounded-2xl p-6 shadow-soft">
                  <h3 className="text-xl font-bold text-primary mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-gray-medium">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-7xl font-headingfont-bold text-primary mb-6">
            Ready to Build Your Personal Brand?
          </h2>
          <p className="text-lg text-gray-medium mb-8 max-w-2xl mx-auto">
            Let's work together to create a powerful LinkedIn presence that attracts
            your ideal clients and grows your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">

            <AnimatedButton
              text="Work With Me"
              to="/contact"
              onClick={scrollToTop}
            />

            {/* <Button variant="cta" size="lg" asChild>
              <Link to="/contact" onClick={scrollToTop}>Work With Me</Link>
            </Button> */}
            <Button variant="outline" size="lg" asChild>
              <Link to="/services" onClick={scrollToTop}>View Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;