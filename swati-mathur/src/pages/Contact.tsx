import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, Clock, Linkedin, Twitter, Youtube, Instagram, Calendar, MagnetIcon } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. I'll get back to you within 24 hours.",
      });
      setFormData({ name: "", email: "", company: "", message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: "smpositivevibesofficial@gmail.com",
      description: "For Brand Collaborations"
    },
    {
      icon: MagnetIcon,
      title: "Linkedin",
      content: "+1 (555) 123-4567",
      description: "Available Mon-Fri, 9am-6pm EST"
    },
    {
      icon: MapPin,
      title: "Location",
      content: "India",
      description: "Open to remote collaboration worldwide"
    },
    {
      icon: Clock,
      title: "Response Time",
      content: "Within 24 hours",
      description: "Usually much faster!"
    }
  ];

  const services = [
    "LinkedIn Ghostwriting",
    "Personal Branding Strategy",
    "Content Calendar Planning",
    "Lead Generation Campaigns",
    "Profile Optimization",
    "Training & Workshops"
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-7xl font-heading font-bold text-primary mb-6">
              Let's Work{" "}
              <span className="relative">
                Together
                <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-accent rounded-full" />
              </span>
            </h1>
            <p className="text-xl text-gray-medium max-w-3xl mx-auto">
              Ready to transform your LinkedIn presence and generate qualified leads?
              Let's discuss your goals and create a customized strategy for your business.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            {/* <Card className="shadow-medium">
              <CardHeader>
                <CardTitle className="text-2xl text-primary font-heading">Send Me a Message</CardTitle>
                <p className="text-gray-medium">
                  Fill out the form below and I'll get back to you within 24 hours.
                </p>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-primary mb-2">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="rounded-xl border-2 border-gray-light focus:border-blue-accent"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-primary mb-2">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="rounded-xl border-2 border-gray-light focus:border-blue-accent"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-primary mb-2">
                      Company (Optional)
                    </label>
                    <Input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="rounded-xl border-2 border-gray-light focus:border-blue-accent"
                      placeholder="Your company name"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-primary mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="rounded-xl border-2 border-gray-light focus:border-blue-accent"
                      placeholder="Tell me about your goals, current challenges, and how I can help you succeed on LinkedIn..."
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="cta"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card> */}

            {/* Contact Info & Quick Actions */}
            <div className="space-y-8">
              {/* Quick Book Call */}
              <Card className="bg-gradient-yellow shadow-yellow">
                <CardContent className="p-8 text-center">
                  <Calendar className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold fontt font-heading text-primary mb-2">
                    Let's Talk Strategy
                  </h3>
                  <p className="text-gray-medium mb-6">
                    Book a 1:1 strategy call directly with me — no forms, no wait.
                  </p>
                  <Button variant="outline" size="lg" className="bg-white">
                    <a
                      href="https://topmate.io/swati_mathur"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Schedule Call Topmate
                    </a>
                  </Button>
                </CardContent>
              </Card>

              {/* Contact Information */}
              {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-xl shadow-soft mb-3">
                      <info.icon className="text-blue-accent" size={20} />
                    </div>
                    <h4 className="font-semibold text-primary mb-1">{info.title}</h4>
                    <p className="font-medium text-gray-medium mb-1">{info.content}</p>
                    <p className="text-sm text-gray-medium">{info.description}</p>
                  </div>
                ))}
              </div> */}

              {/* Services List */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-primary font-heading">What I Can Help With</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {services.map((service, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-blue-accent rounded-full" />
                        <span className="text-sm text-gray-medium">{service}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Social Links */}
              <div className="text-center">
                <p className="text-gray-medium mb-4">Or connect with me on social media</p>
                <div className="flex justify-center space-x-4">
                  <a
                    href="https://www.linkedin.com/in/smpositivevibes/"
                    className="inline-flex items-center justify-center w-12 h-12 bg-blue-accent text-white rounded-xl hover:bg-blue-accent/90 transition-colors duration-200"
                    aria-label="LinkedIn"
                    target="_blank"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href="https://x.com/SMpositivevibes"
                    className="inline-flex items-center justify-center w-12 h-12 bg-gray-medium text-white rounded-xl hover:bg-gray-medium/90 transition-colors duration-200"
                    aria-label="Twitter"
                    target="_blank"
                  >
                    <Twitter size={20} />
                  </a>
                  {/* <a
                    href="mailto:hello@digitalexpert.com"
                    className="inline-flex items-center justify-center w-12 h-12 bg-yellow-primary text-primary rounded-xl hover:bg-yellow-primary/90 transition-colors duration-200"
                    aria-label="Email"
                  >
                    <Mail size={20} />
                  </a> */}

                  <a
                    href="https://www.youtube.com/@SMPositivevibes"
                    className="inline-flex items-center justify-center w-12 h-12 bg-red-500 text-primary rounded-xl hover:bg-red-400 transition-colors duration-200"
                    aria-label="Email"
                    target="_blank"
                  >
                    <Youtube size={20} />
                  </a>

                  <a
                    href="https://www.instagram.com/smpositivevibes/"
                    className="inline-flex items-center justify-center w-12 h-12 bg-pink-500 text-primary rounded-xl hover:bg-red-400 transition-colors duration-200"
                    aria-label="Email"
                    target="_blank"
                  >
                    <Instagram size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gradient-subtle">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-6xl font-heading font-bold text-primary mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-primary mb-2">How quickly can we get started?</h3>
              <p className="text-gray-medium text-sm">Usually within 1-2 weeks after our initial strategy call and contract signing.</p>
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-2">Do you work with all industries?</h3>
              <p className="text-gray-medium text-sm">I work with B2B professionals, coaches, consultants, and service-based businesses primarily.</p>
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-2">What's the minimum commitment?</h3>
              <p className="text-gray-medium text-sm">Most services require a 3-month minimum to see meaningful results from LinkedIn marketing.</p>
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-2">Do you guarantee results?</h3>
              <p className="text-gray-medium text-sm">While I can't guarantee specific numbers, I have a proven track record and offer performance-based adjustments.</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;