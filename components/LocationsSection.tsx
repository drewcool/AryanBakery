"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const locations = [
  {
    city: "Bandra West, Mumbai",
    tagline: "The Flagship Bakery & Lamination Studio",
    description:
      "Our original sanctuary. Designed with charred French oak, brushed brass, and an open-view glass lamination room where our 72-layer dough is folded daily at dawn.",
    address: "Pali Hill Road, Bandra West",
    hours: "Daily • 7:00 AM – 10:00 PM",
  },
  {
    city: "Kala Ghoda, Fort",
    tagline: "The Heritage Espresso & Viennoiserie Bar",
    description:
      "Housed within a restored 19th-century colonial archway. An intimate morning room dedicated to single-origin brews and warm, fresh-baked croissants.",
    address: "Rampart Row, Kala Ghoda",
    hours: "Daily • 8:00 AM – 9:30 PM",
  },
];

export default function LocationsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".locations-animate",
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
      id="locations"
      className="relative w-full bg-[#0e0a08] text-white border-t border-white/10 overflow-hidden"
      style={{
        paddingLeft: "clamp(24px, 7vw, 140px)",
        paddingRight: "clamp(24px, 7vw, 140px)",
        marginTop: "8rem",
        paddingTop: "6rem",
        paddingBottom: "6rem",
      }}
    >
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/3 right-10 w-[500px] h-[250px] bg-[#c89b63]/6 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="locations-animate mb-16">
          <div className="inline-flex items-center gap-3 text-xs font-sans font-medium tracking-[0.28em] text-[#c89b63] uppercase mb-4">
            <span className="w-8 h-[1px] bg-[#c89b63]" />
            SANCTUARIES
          </div>
          <h2 className="text-4xl sm:text-5xl font-serif font-normal tracking-tight text-white leading-tight">
            Where the craft{" "}
            <span className="font-serif italic text-[#e5b874]">lives.</span>
          </h2>
        </div>

        {/* Locations List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {locations.map((loc, index) => (
            <div
              key={index}
              className="locations-animate group border-l-2 border-[#c89b63]/40 hover:border-[#c89b63] transition-colors duration-500"
              style={{ paddingLeft: "2.5rem", paddingRight: "1rem" }}
            >
              <span className="block text-xs font-sans tracking-[0.22em] text-[#c89b63] uppercase mb-2">
                {loc.tagline}
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif text-white font-normal mb-4 group-hover:text-[#e5b874] transition-colors duration-300">
                {loc.city}
              </h3>
              <p
                className="font-sans text-sm sm:text-base text-white/65 leading-relaxed mb-6 font-light"
                style={{ maxWidth: "480px" }}
              >
                {loc.description}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-sans tracking-widest text-white/40 uppercase border-t border-white/10 pt-4">
                <span>{loc.address}</span>
                <span className="text-[#c89b63]/80">{loc.hours}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
