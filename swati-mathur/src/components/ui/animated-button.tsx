import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

interface AnimatedButtonProps {
    text: string;                  // Button text
    href?: string;                  // External link
    to?: string;                    // Internal link (react-router)
    size?: "sm" | "lg" | "default"; // Button size
    variant?: string;               // Button variant like "cta"
    onClick?: () => void;           // Optional click handler
}

export function AnimatedButton({
    text,
    href,
    to,
    size = "lg",
    variant = "cta",
    onClick,
}: AnimatedButtonProps) {
    const content = (
        <>
            <span className="mr-8 transition-opacity duration-500 group-hover:opacity-0">
                {text}
            </span>
            <i className="absolute right-1 top-1 bottom-1 rounded-sm z-10 grid w-1/4 place-items-center transition-all duration-500 bg-primary-foreground/15 group-hover:w-[calc(100%-0.5rem)] group-active:scale-95">
                <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
            </i>
        </>
    );

    // Internal link
    if (to) {
        return (
            <Button
                variant={variant}
                size={size}
                asChild
                className="group relative overflow-hidden"
            >
                <Link to={to} onClick={onClick}>
                    {content}
                </Link>
            </Button>
        );
    }

    // External link
    return (
        <Button
            variant={variant}
            size={size}
            asChild
            className="group relative overflow-hidden"
        >
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClick}
            >
                {content}
            </a>
        </Button>
    );
}
