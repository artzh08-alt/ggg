"use client";

import { ReactNode } from "react";

interface AnimatedCardProps {
  children: ReactNode;
  delay?: number;
  animation?: "slideInUp" | "slideInLeft" | "slideInRight" | "float" | "glow";
}

export default function AnimatedCard({
  children,
  delay = 0,
  animation = "slideInUp",
}: AnimatedCardProps) {
  const animationMap: Record<string, string> = {
    slideInUp: "slideInUp",
    slideInLeft: "slideInLeft",
    slideInRight: "slideInRight",
    float: "float",
    glow: "glow",
  };

  return (
    <div
      style={{
        animation: `${animationMap[animation]} 0.6s ease-out forwards`,
        animationDelay: `${delay}ms`,
        opacity: 0,
      }}
    >
      {children}
    </div>
  );
}
