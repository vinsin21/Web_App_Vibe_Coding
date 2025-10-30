import { Star, Users, TrendingUp, Target } from "lucide-react";

const SocialProofSection = () => {
  const stats = [
    {
      icon: Users,
      number: "95K+",
      label: "LinkedIn Followers",
      color: "text-blue-accent",
    },
    {
      icon: TrendingUp,
      number: "500%",
      label: "Average Engagement Increase",
      color: "text-yellow-primary",
    },
    {
      icon: Target,
      number: "200+",
      label: "Successful Campaigns",
      color: "text-blue-accent",
    },
    {
      icon: Star,
      number: "4.9/5",
      label: "Client Satisfaction",
      color: "text-yellow-primary",
    },
  ];

  const logoCompanies = [
    "Business Insider",
    "Forbes",
    "Entrepreneur",
    "Marketing Land",
    "Social Media Today",
  ];

  return (
    <section className="py-16 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white shadow-soft mb-4 ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <div className="text-2xl lg:text-3xl font-bold text-primary mb-1">
                {stat.number}
              </div>
              <div className="text-sm text-gray-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Featured In */}
        <div className="text-center">
          <p className="text-sm text-gray-medium mb-6">As featured in:</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {logoCompanies.map((company, index) => (
              <div
                key={index}
                className="text-sm font-medium text-gray-medium hover:text-primary transition-colors duration-200"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;