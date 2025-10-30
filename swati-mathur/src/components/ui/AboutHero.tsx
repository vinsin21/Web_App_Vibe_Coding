"use client";

import { motion } from "framer-motion";
import { ArrowRight, Medal, Trophy, BadgeCheck, Star, Award, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { AnimatedButton } from "./animated-button";

const features = [
    {
        id: 1,
        icon: Trophy,
        title: "LinkedIn Top Voice 2024",
        description: "Recognized as one of the top content creators on LinkedIn for 2024.",
        image: "https://plus.unsplash.com/premium_photo-1661611348740-fe9be834ce43?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 2,
        icon: Medal,
        title: "MBA Gold Medalist (2019)",
        description: "Awarded the gold medal for academic excellence in my MBA program.",
        image: "https://plus.unsplash.com/premium_photo-1661626862117-7991e4dad59e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 3,
        icon: Star,
        title: "Top 1% on Topmate",
        description: "Ranked in the top 1% of professionals on the Topmate platform.",
        image: "https://plus.unsplash.com/premium_photo-1664476562678-91d1432d2d7c?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 4,
        icon: BadgeCheck,
        title: "30+ Brand Collaborations",
        description: "Successful partnerships with over 30 brands across industries.",
        image: "https://plus.unsplash.com/premium_photo-1661632461350-44bd9316c309?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 5,
        icon: Award,
        title: "Featured in 2 E-Magazines",
        description: "Recognized and featured in two prominent digital magazines.",
        image: "https://plus.unsplash.com/premium_photo-1661596923788-26aceb46d6c7?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 6,
        icon: TrendingUp,
        title: "#139 in India's Top 200 LinkedIn Creators",
        description: "Ranked among India's top LinkedIn creators by Favikon in 2024.",
        image: "https://media.istockphoto.com/id/1320207991/photo/head-shot-portrait-confident-indian-businesswoman-with-arms-crossed.jpg?s=1024x1024&w=is&k=20&c=zwxcQfoj2ucM26Jz3OOs7UYgVQc7DXr_AUlEHaKq0U0="
    }
];

export function AboutHero() {
    const [currentFeature, setCurrentFeature] = useState(0);
    const [progress, setProgress] = useState(0);
    const featureRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => (prev >= 100 ? 100 : prev + 1));
        }, 100);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (progress >= 100) {
            setTimeout(() => {
                setCurrentFeature((prev) => (prev + 1) % features.length);
                setProgress(0);
            }, 200);
        }
    }, [progress]);

    const handleFeatureClick = (index: number) => {
        setCurrentFeature(index);
        setProgress(0);
    };

    return (
        <div className="min-h-screen mt-6 py-12 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                {/* <div className="text-center mb-12 sm:mb-16">
                    <span className="text-blue-500 font-semibold text-xs sm:text-sm uppercase tracking-wider">
                        Personal Branding Expert
                    </span>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black dark:text-white mt-3 sm:mt-4 mb-4 sm:mb-6 px-2">
                        Hey, I'm{" "}
                        <span className="relative inline-block">
                            Swati Mathur
                            <span className="absolute bottom-1 left-0 w-full h-1 bg-blue-500 rounded-full" />
                        </span>
                    </h1>
                    <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto px-4">
                        Trusted by <span className="font-semibold text-blue-500">100K+ people</span> across platforms.
                    </p>
                </div> */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl lg:text-7xl font-heading font-bold text-primary mb-6">
                        Hye, I'm Swati{" "}
                        <span className="relative">
                            Mathur
                            <span className="absolute bottom-0 left-0 w-full h-1 bg-yellow-primary rounded-full" />
                        </span>
                    </h1>
                    {/* <p className="text-xl text-gray-medium max-w-3xl mx-auto mb-8">
                        Comprehensive digital marketing services to help you build authority,
                        generate leads, and grow your business through strategic LinkedIn marketing.
                    </p> */}
                    {/* <Button variant="cta" size="lg" asChild className="hover:scale-110">
                            <a
                              href="https://topmate.io/swati_mathur"
                              target="_blank"
                              rel="noopener noreferrer"
                            >Book a Strategy Call</a>
                            {/* <Link to="/contact" onClick={scrollToTop}>Book a Strategy Call</Link> */}

                </div>

                <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 lg:gap-16 gap-8">
                    {/* Left Side */}
                    <div className="w-full">
                        {/* Features List */}
                        <div className="space-y-4 sm:space-y-6">
                            {features.map((feature, index) => {
                                const Icon = feature.icon;
                                const isActive = currentFeature === index;

                                return (
                                    <div
                                        key={feature.id}
                                        ref={(el) => (featureRefs.current[index] = el)}
                                        className={`w-full cursor-pointer transition-all duration-300 ${isActive
                                            ? "bg-white dark:bg-black/80 shadow-md sm:shadow-xl dark:shadow-none rounded-xl border border-gray-100 dark:border-gray-800"
                                            : ""
                                            }`}
                                        onClick={() => handleFeatureClick(index)}
                                    >
                                        <div className="flex items-start p-4 sm:p-5">
                                            <div
                                                className={`p-2 sm:p-3 rounded-full flex-shrink-0 mt-1 ${isActive
                                                    ? "bg-yellow-500 text-white"
                                                    : "bg-yellow-100 dark:bg-gray-800 text-yellow-500"
                                                    }`}
                                            >
                                                <Icon size={20} className="sm:w-5 sm:h-5" />
                                            </div>

                                            <div className="ml-3 sm:ml-4 flex-1">
                                                <h3
                                                    className={`text-base sm:text-lg font-semibold ${isActive
                                                        ? "text-gray-900 dark:text-white"
                                                        : "text-gray-700 dark:text-gray-300"
                                                        }`}
                                                >
                                                    {feature.title}
                                                </h3>
                                                <p
                                                    className={`text-sm sm:text-base mt-1 ${isActive
                                                        ? "text-gray-600 dark:text-gray-400"
                                                        : "text-gray-500 dark:text-gray-500"
                                                        }`}
                                                >
                                                    {feature.description}
                                                </p>
                                                {isActive && (
                                                    <div className="mt-3 bg-gray-100 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
                                                        <motion.div
                                                            className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500"
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${progress}%` }}
                                                            transition={{ duration: 0.1, ease: "linear" }}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Email CTA */}
                        <div className="mt-6 sm:mt-8 p-4 sm:p-5 bg-gradient-to-r from-yellow-50 to-yellow-100 dark:from-yellow-900/30 dark:to-yellow-800/30 rounded-lg sm:rounded-xl border border-yellow-200 dark:border-yellow-900/50">
                            <p className="text-sm sm:text-base font-medium text-gray-800 dark:text-white">
                                Let's build your brand →{" "}
                                <a
                                    href="mailto:smpositivevibesofficial@gmail.com"
                                    className="text-yellow-600 dark:text-yellow-400 hover:underline"
                                >
                                    smpositivevibesofficial@gmail.com
                                </a>
                            </p>
                        </div>

                        {/* Button */}
                        <Button
                            variant="outline"
                            size="lg"
                            asChild
                            className="group w-full sm:w-auto mt-6 sm:mt-8 border-2 border-yellow-500 hover:bg-yellow-500 hover:text-white transition-colors duration-300"
                        >
                            <a href="https://www.youtube.com/watch?v=An9N-fX_kLM" className="flex items-center justify-center gap-2"
                                target="_blank" rel="noopener noreferrer"
                            >

                                Watch My Full Story
                                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
                            </a>
                        </Button>
                    </div>

                    {/* Right Side - Image */}
                    <div className="w-full mb-6 sm:mb-0 lg:mb-0">
                        <motion.div
                            key={currentFeature}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="relative aspect-square sm:aspect-video lg:aspect-[4/3]"
                        >
                            <img
                                className="rounded-xl sm:rounded-2xl border border-gray-100 dark:border-gray-800 shadow-md sm:shadow-lg w-full h-full object-cover"
                                src={features[currentFeature].image}
                                alt={features[currentFeature].title}
                            />
                        </motion.div>
                    </div>
                </div>
            </div>
        </div >
    );
}