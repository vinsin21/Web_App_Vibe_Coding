import { Link } from "react-router-dom";
import { AnimatedButton } from "@/components/ui/animated-button"; // From our earlier reusable button
import { TiltedScroll } from "@/components/ui/tilted-scroll";

export function AboutLeft({ scrollToTop }: { scrollToTop: () => void }) {
    // Your features list turned into TiltedScroll format
    const aboutItems = [
        { id: "1", text: "LinkedIn Top Voice 2024" },
        { id: "2", text: "MBA Gold Medalist (2019)" },
        { id: "3", text: "Top 1% on Topmate" },
        { id: "4", text: "30+ brand collaborations" },
        { id: "5", text: "Featured in 2 e-magazines" },
        { id: "6", text: "Ranked #139 in India’s Top 200 LinkedIn Creators (Favikon, 2024)" },
    ];

    return (
        <div className="space-y-8">
            {/* Heading */}
            <div>
                <h1 className="text-4xl lg:text-5xl font-heading font-bold text-primary mb-6">
                    Hey, I&apos;m{" "}
                    <span className="relative">
                        Swati Mathur
                        <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-accent rounded-full" />
                    </span>
                </h1>

                {/* Intro Paragraph */}
                <div className="text-lg text-gray-medium space-y-4">
                    <p className="mt-4">
                        Trusted by 100K+ across platforms — here’s why people work with me:
                    </p>

                    {/* Tilted Scroll Animation */}
                    <TiltedScroll items={aboutItems} className="mt-6" />

                    {/* Email */}
                    <p className="mt-4">
                        <strong>Let’s build your brand → smpositivevibesofficial@gmail.com</strong>
                    </p>
                </div>
            </div>

            {/* Animated Button */}
            <AnimatedButton
                text="Read My Full Story"
                to="/contact"
                onClick={scrollToTop}
                size="lg"
            />
        </div>
    );
}
