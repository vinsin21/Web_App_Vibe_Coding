import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Anushka Ojha",
      role: "Chief Coordinator",
      content: "On February 28th, 2024, I had my first phone call with Swati Mathur. Our conversation lasted 1.5 hours...",
      rating: 5,
      image: "https://media.licdn.com/dms/image/v2/D4D03AQE85D56sObZQg/profile-displayphoto-shrink_400_400/B4DZOWhqmSHcAk-/0/1733397229965?e=1757548800&v=beta&t=PVlIdyeagvdLTBzONKPm4EUPrSWxuZYH147s-ZerUJc"
    },
    {
      name: "Sayoni (Mahapatra) Chatterji",
      role: "Co-Founder, Early Morning Memories",
      content: "I have come across Swati through LinkedIn content posting. Through DM we spoke about technical aspects...",
      rating: 5,
      image: "https://media.licdn.com/dms/image/v2/D5603AQHaUZqHaz-IQQ/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1719912728923?e=1757548800&v=beta&t=8ma-Ke5oyYKaSuVHtljm79zUU7fWe78FHFwLfiFFToE"
    },
    {
      name: "Rishi Mehra",
      role: "Head of Content, Nuances",
      content: "Thank you for the insightful session and for all implementation points Swati...",
      rating: 5,
      image: "https://media.licdn.com/dms/image/v2/D4D03AQFHTK5LF7rl-g/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1711972292751?e=1757548800&v=beta&t=iU-ttqnnQDcxDm704OT0TczQG-Mlo7428KmBOxGxsac"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  // ✅ Auto-slide every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 2000); // change every 5 seconds

    // Cleanup the interval on unmount
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-6xl font-heading font-bold text-primary mb-4">
            What Clients Say
          </h2>
          <p className="text-lg text-gray-medium">
            Real results from real people who transformed their LinkedIn presence
          </p>
        </div>

        <div className="relative">
          {/* Main testimonial */}
          <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-soft text-center relative">
            <Quote className="absolute top-6 left-6 text-yellow-primary opacity-20" size={48} />

            <div className="mb-8">
              <img
                src={currentTestimonial.image}
                alt={currentTestimonial.name}
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
              />
              <div className="flex justify-center mb-4">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} className="text-yellow-primary fill-current" />
                ))}
              </div>
            </div>

            <blockquote className="text-lg lg:text-xl text-gray-medium mb-8 leading-relaxed">
              "{currentTestimonial.content}"
            </blockquote>

            <div>
              <div className="font-semibold text-primary text-lg">
                {currentTestimonial.name}
              </div>
              <div className="text-gray-medium">
                {currentTestimonial.role}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center mt-8 space-x-4">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              className="rounded-full"
            >
              <ChevronLeft size={20} />
            </Button>

            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors duration-200 ${index === currentIndex ? "bg-blue-accent" : "bg-gray-light"
                    }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              className="rounded-full"
            >
              <ChevronRight size={20} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
