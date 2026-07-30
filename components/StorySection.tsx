"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function StorySection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".story-animate",
        { y: 75, opacity: 0, rotate: 4 },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          duration: 1.3,
          ease: "power3.out",
          stagger: 0.18,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative w-full bg-[#0e0a08] text-white border-t border-white/10 overflow-hidden"
      style={{
        paddingLeft: "clamp(24px, 7vw, 140px)",
        paddingRight: "clamp(24px, 7vw, 140px)",
        marginTop: "8rem",
        paddingTop: "6rem",
        paddingBottom: "6rem",
      }}
    >
      {/* Subtle ambient gold glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[300px] bg-[#c89b63]/6 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="story-animate mb-12">
          <div className="inline-flex items-center gap-3 text-xs font-sans font-medium tracking-[0.28em] text-[#c89b63] uppercase mb-4">
            <span className="w-8 h-[1px] bg-[#c89b63]" />
            OUR STORY
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-normal tracking-tight text-white leading-tight">
            A pursuit of{" "}
            <span className="font-serif italic text-[#e5b874]">
              unhurried perfection.
            </span>
          </h2>
        </div>

        {/* Poetic Story Paragraphs */}
        <div
          className="space-y-8 border-l-2 border-[#c89b63]/50"
          style={{ paddingLeft: "2.5rem" }}
        >
          <p className="story-animate font-serif text-xl sm:text-2xl text-white/85 font-light leading-relaxed">
            AryanBakery began with a singular obsession: to recreate the
            unmistakable crisp honeycomb texture and cultured aroma of authentic
            French Normandy viennoiserie, uncompromised by modern shortcuts.
          </p>

          <p className="story-animate font-sans text-base sm:text-lg text-white/65 font-light leading-relaxed">
            We believe true luxury is time. Every croissant that leaves our
            ovens represents 48 hours of patient fermentation, precise sheeted
            lamination, and careful folding by hand. By limiting our daily bake,
            we ensure that each piece retains its delicate shatter-crisp crust and
            airy, buttery soul.
          </p>

          <p className="story-animate font-sans text-sm sm:text-base text-[#e5b874]/90 font-normal tracking-wide italic pt-2">
            — Founded in 2024 • Baked fresh at dawn, every single day.
          </p>
        </div>
      </div>
    </section>
  );
}
