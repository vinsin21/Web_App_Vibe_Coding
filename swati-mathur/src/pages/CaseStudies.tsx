import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { TrendingUp, Users, Target, ArrowRight, ExternalLink } from "lucide-react";
import { scrollToTop } from "@/lib/navigation";
import { AnimatedButton } from "@/components/ui/animated-button";

const CaseStudies = () => {
  const caseStudies = [
    {
      client: "Corporate Impact Magazine 🤩🎊",
      industry: "SaaS Technology",
      challenge: "Low LinkedIn engagement and no qualified leads from social media",
      solution: "Comprehensive personal branding and content strategy with targeted outreach",
      results: [
        { metric: "10x", label: "Increase in post impressions" },
        { metric: "500%", label: "Growth in LinkedIn followers" },
        { metric: "50+", label: "Qualified leads generated" },
        { metric: "$200K", label: "New business closed" }
      ],
      testimonial: "The transformation has been incredible. We went from getting zero leads from LinkedIn to it becoming our primary source of qualified prospects.",
      image: "https://media.licdn.com/dms/image/v2/D5622AQHUF4zRiN-01g/feedshare-shrink_800/feedshare-shrink_800/0/1718456779330?e=1757548800&v=beta&t=Kw3gH5ed-p0Tqt8qkcve5XgeyqWvm2pZxaigIbL48b4",
      featured: true
    },
    {
      client: "Top 200 LinkedIn Creators in India and I am one of them",
      industry: "Professional Services",
      challenge: "Struggling to establish thought leadership and generate B2B leads",
      solution: "Strategic content creation focused on industry insights and lead nurturing",
      results: [
        { metric: "400%", label: "Increase in engagement rate" },
        { metric: "15K", label: "New LinkedIn connections" },
        { metric: "30+", label: "Speaking opportunities" },
        { metric: "3x", label: "Website traffic from LinkedIn" }
      ],
      testimonial: "Our engagement rates skyrocketed and we're now seen as thought leaders in our industry. The ROI has been phenomenal.",
      image: "https://media.licdn.com/dms/image/v2/D5622AQGmDlp-5vVKQA/feedshare-shrink_800/feedshare-shrink_800/0/1717075536859?e=1757548800&v=beta&t=IcGEhb-DKQLCIM07RhDLnsFygg-U-u1-_B0xT8wren8",
      featured: false
    },
    {
      client: "Business Coach",
      industry: "Coaching & Consulting",
      challenge: "Difficulty converting social media presence into paying clients",
      solution: "Complete funnel optimization with strategic content and automated nurturing",
      results: [
        { metric: "25%", label: "Conversion rate to sales calls" },
        { metric: "100+", label: "Qualified leads per month" },
        { metric: "60%", label: "Increase in booking rate" },
        { metric: "$150K", label: "Additional annual revenue" }
      ],
      testimonial: "The lead generation system completely transformed my business. I now have a consistent flow of high-quality prospects.",
      image: "https://media.licdn.com/dms/image/v2/D5622AQEnobelftH9ww/feedshare-shrink_800/B56ZbYgj.BGsAg-/0/1747389146735?e=1757548800&v=beta&t=M6ocFpfAqcyC1dgeu29EC0NtcdIZzC3crl8n5pQnx6Y",
      featured: false
    }
  ];

  const metrics = [
    {
      icon: TrendingUp,
      number: "500%",
      label: "Average Engagement Increase",
      description: "Across all client campaigns"
    },
    {
      icon: Users,
      number: "100K+",
      label: "Total Followers Generated",
      description: "For clients across all industries"
    },
    {
      icon: Target,
      number: "1000+",
      label: "Qualified Leads Generated",
      description: "In the last 12 months"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-7xl font-heading font-bold text-primary mb-6">
            My{" "}
            <span className="relative">
              Success Stories
              <span className="absolute bottom-0 left-0 w-full h-1 bg-yellow-primary rounded-full" />
            </span>
          </h1>
          <p className="text-xl text-gray-medium max-w-3xl mx-auto mb-8">
            Real results from real businesses. See how strategic LinkedIn marketing
            has transformed our clients' lead generation and business growth.
          </p>
        </div>
      </section>


      {/* Case Studies */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {caseStudies.map((study, index) => (
            <Card key={index} className={`overflow-hidden ${study.featured ? 'ring-2 ring-blue-accent' : ''}`}>
              {study.featured && (
                <div className="bg-blue-accent text-white text-center py-2 text-sm font-medium">
                  Featured Case Study
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="p-8">
                  <CardHeader className="px-0 pt-0">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <CardTitle className="text-2xl text-primary mb-1">{study.client}</CardTitle>
                        <p className="text-blue-accent font-medium">{study.industry}</p>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="px-0 space-y-6">
                    {/* <div>
                      <h3 className="font-semibold text-primary mb-2">Challenge</h3>
                      <p className="text-gray-medium">{study.challenge}</p>
                    </div> */}

                    {/* <div>
                      <h3 className="font-semibold text-primary mb-2">Solution</h3>
                      <p className="text-gray-medium">{study.solution}</p>
                    </div> */}

                    {/* <div>
                      <h3 className="font-semibold text-primary mb-4">Results</h3>
                      <div className="grid grid-cols-2 gap-4">
                        {study.results.map((result, resultIndex) => (
                          <div key={resultIndex} className="text-center bg-gradient-subtle rounded-xl p-4">
                            <div className="text-2xl font-bold text-primary">{result.metric}</div>
                            <div className="text-sm text-gray-medium">{result.label}</div>
                          </div>
                        ))}
                      </div>
                    </div> */}

                    <div className="bg-yellow-light/30 rounded-xl p-4">
                      <p className="text-gray-medium italic">"{study.testimonial}"</p>
                    </div>
                  </CardContent>
                </div>

                <div className="lg:p-8">
                  <img
                    src={study.image}
                    alt={`${study.client} case study`}
                    className="w-full h-full object-cover rounded-xl shadow-medium"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Results Overview */}
      <section className="py-16 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {metrics.map((metric, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-soft mb-4">
                  <metric.icon className="text-blue-accent" size={28} />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                  {metric.number}
                </div>
                <div className="text-lg font-semibold text-primary mb-1">
                  {metric.label}
                </div>
                <div className="text-sm text-gray-medium">
                  {metric.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-6xl font-heading font-bold text-primary mb-6">
            Ready to Achieve Similar Results?
          </h2>
          <p className="text-lg text-gray-medium mb-8 max-w-2xl mx-auto">
            Let's discuss your business goals and create a customized LinkedIn marketing
            strategy that delivers measurable results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* <Button variant="cta" size="lg" asChild>
              <Link to="/contact" onClick={scrollToTop}>
                Book Strategy Call
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button> */}
            <AnimatedButton
              text="Book Strategy Call"
              to="/contact"
              onClick={scrollToTop}
            />
            <Button variant="outline" size="lg" asChild>
              <Link to="/services" onClick={scrollToTop}>
                View Services
                <ExternalLink className="ml-2" size={20} />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CaseStudies;