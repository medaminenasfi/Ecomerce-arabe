"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type AnimationName =
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "zoom"
  | "fade"
  | "blur-up";

interface AnimatedProps {
  children: React.ReactNode;
  className?: string;
  animation?: AnimationName;
  delay?: number;
  duration?: number;
  threshold?: number;
  once?: boolean;
  as?: "div" | "section" | "li" | "span";
}

/**
 * Reveals its children when they scroll into view.
 * Motion lives in globals.css (`.reveal`) so it is GPU-friendly and is
 * disabled automatically for users who prefer reduced motion.
 */
export function Animated({
  children,
  className,
  animation = "fade-up",
  delay = 0,
  duration = 700,
  threshold = 0.15,
  once = true,
  as: Tag = "div",
}: AnimatedProps) {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, once]);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      data-animation={animation}
      data-visible={isVisible}
      className={cn("reveal", className)}
      style={
        {
          "--reveal-duration": `${duration}ms`,
          "--reveal-delay": `${delay}ms`,
        } as React.CSSProperties
      }
    >
      {children}
    </Tag>
  );
}

interface StaggeredProps {
  children: React.ReactNode[];
  className?: string;
  animation?: AnimationName;
  staggerDelay?: number;
  duration?: number;
}

export function Staggered({
  children,
  className,
  animation = "fade-up",
  staggerDelay = 100,
  duration = 700,
}: StaggeredProps) {
  return (
    <div className={className}>
      {children.map((child, index) => (
        <Animated key={index} animation={animation} delay={index * staggerDelay} duration={duration}>
          {child}
        </Animated>
      ))}
    </div>
  );
}
