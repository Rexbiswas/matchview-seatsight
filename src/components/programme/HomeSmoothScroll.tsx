"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HomeSmoothScrollProps {
  children: ReactNode;
}

export function isReducedMotionPreferred(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HomeSmoothScroll({ children }: HomeSmoothScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (isReducedMotionPreferred()) {
        return;
      }

      const lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        touchMultiplier: 1.2,
      });

      lenis.on("scroll", ScrollTrigger.update);

      const updateTicker = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(updateTicker);
      gsap.ticker.lagSmoothing(0);

      // Home page intro stagger (header, scoreboard, hero stadium)
      gsap.from("[data-hero-intro]", {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      // Timeline progress bar animates to current minute
      gsap.from("[data-timeline-bar]", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.75,
        delay: 0.15,
        ease: "power2.out",
        clearProps: "transform",
      });

      // Match list rows reveal on scroll with ScrollTrigger
      const rows = gsap.utils.toArray<HTMLElement>("[data-match-row]");
      if (rows.length > 0) {
        gsap.from(rows, {
          y: 14,
          opacity: 0,
          duration: 0.4,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#match-list",
            start: "top 88%",
            once: true,
          },
        });
      }

      return () => {
        gsap.ticker.remove(updateTicker);
        lenis.destroy();
      };
    },
    { scope: containerRef }
  );

  return <div ref={containerRef}>{children}</div>;
}
