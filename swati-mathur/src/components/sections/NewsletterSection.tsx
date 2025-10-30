import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Star, Users, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Successfully subscribed!",
        description: "You'll receive actionable marketing tips every week.",
      });
      setEmail("");
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-medium overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Content */}
            <div className="p-8 lg:p-12">
              <div className="flex items-center space-x-2 mb-6">
                <Mail className="text-blue-accent" size={24} />
                <span className="text-sm font-medium text-blue-accent">Free Weekly Newsletter</span>
              </div>

              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary mb-4">
                Subscribe to{" "}
                <span className="relative">
                  MarketingNotes
                  <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-accent rounded-full opacity-50" />
                </span>
              </h2>

              <p className="text-gray-medium mb-8 leading-relaxed">
                Each week, I share actionable marketing tips, LinkedIn strategies,
                and insights from working with 100+ successful personal brands,
                directly to your inbox.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4 mb-8">
                <Input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="rounded-xl border-2 border-gray-light focus:border-blue-accent"
                />
                <Button
                  type="submit"
                  variant="accent"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Subscribing..." : "Subscribe Free"}
                </Button>
              </form>

              <p className="text-xs text-gray-medium">
                By subscribing, you'll be signed up to my free newsletter, which sometimes
                includes mentions of my services and courses. You can opt-out at any time.
                Here's our privacy policy if you'd like to read more.
              </p>
            </div>

            {/* Stats & Social Proof */}
            <div className="bg-gradient-subtle p-8 lg:p-12 flex flex-col justify-center">
              <div className="text-center mb-8">
                <div className="text-sm text-gray-medium mb-4">Join a growing community of</div>
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <Users className="text-blue-accent" size={24} />
                  <span className="text-2xl font-bold text-primary">10,000+</span>
                </div>
                <div className="text-gray-medium">marketing professionals</div>
              </div>

              <div className="flex items-center justify-center space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="text-yellow-primary fill-current" />
                ))}
                <span className="ml-2 text-sm text-gray-medium">200+ reviews</span>
              </div>

              <div className="flex -space-x-2 justify-center">
                {[
                  "https://media.licdn.com/dms/image/v2/D4D03AQE85D56sObZQg/profile-displayphoto-shrink_400_400/B4DZOWhqmSHcAk-/0/1733397229965?e=1757548800&v=beta&t=PVlIdyeagvdLTBzONKPm4EUPrSWxuZYH147s-ZerUJc",
                  "https://media.licdn.com/dms/image/v2/D5603AQHaUZqHaz-IQQ/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1719912728923?e=1757548800&v=beta&t=8ma-Ke5oyYKaSuVHtljm79zUU7fWe78FHFwLfiFFToE",
                  "https://media.licdn.com/dms/image/v2/D4D03AQFHTK5LF7rl-g/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1711972292751?e=1757548800&v=beta&t=iU-ttqnnQDcxDm704OT0TczQG-Mlo7428KmBOxGxsac",
                ].map((src, index) => (
                  <img
                    key={index}
                    src={src}
                    alt={`Subscriber ${index + 1}`}
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;