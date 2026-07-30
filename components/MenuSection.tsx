"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const menuItems = [
  {
    id: "croissant",
    label: "Viennoiserie",
    title: "Signature Croissant",
    description:
      "72 hand-folded layers of Normandy AOP butter. Rested for 48 hours. Baked at dawn.",
    price: "₹420",
    tag: "Chef's Selection",
    image: "/menu_croissant.png",
  },
  {
    id: "coffee",
    label: "Brew Bar",
    title: "Dawn Latte",
    description:
      "Single-origin Ethiopian arabica, pulled slow. Crowned with hand-steamed oat milk art.",
    price: "₹320",
    tag: "House Favourite",
    image: "/menu_coffee.png",
  },
  {
    id: "tart",
    label: "Pâtisserie",
    title: "Noir Chocolate Tart",
    description:
      "72% Valrhona ganache in a butter-sand shell. Finished with edible gold leaf.",
    price: "₹580",
    tag: "Limited Daily",
    image: "/menu_tart.png",
  },
];

export default function MenuSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".menu-animate",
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
      id="menu"
      className="relative w-full bg-[#0e0a08] text-white pb-28 md:pb-36 overflow-hidden border-t border-white/10"
      style={{
        paddingLeft: "clamp(24px, 7vw, 140px)",
        paddingRight: "clamp(24px, 7vw, 140px)",
        marginTop: "8rem",
        paddingTop: "5rem",
      }}
    >
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#c89b63]/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="menu-animate flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-3 text-xs font-sans font-medium tracking-[0.28em] text-[#c89b63] uppercase mb-4">
              <span className="w-8 h-[1px] bg-[#c89b63]" />
              THE MENU
            </div>
            <h2 className="text-4xl sm:text-5xl font-serif font-normal tracking-tight text-white leading-tight">
              Crafted with{" "}
              <span className="font-serif italic text-[#e5b874]">intention.</span>
            </h2>
          </div>
          <a
            href="#"
            className="shrink-0 font-sans tracking-[0.2em] uppercase text-[#c89b63] border border-[#c89b63]/40 rounded-full hover:bg-[#c89b63] hover:text-[#0e0a08] transition-all duration-300 inline-flex items-center justify-center"
            style={{ fontSize: "11px", padding: "14px 36px", marginBottom: "1.5rem" }}
          >
            Full Menu →
          </a>
        </div>

        {/* Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="menu-animate group relative rounded-2xl overflow-hidden border border-white/10 hover:border-[#c89b63]/60 transition-all duration-500 bg-[#13100d] cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#13100d] via-[#13100d]/20 to-transparent" />

                {/* Tag badge */}
                <span
                  className="absolute top-4 left-4 inline-flex items-center justify-center font-sans font-semibold tracking-[0.15em] uppercase rounded-full bg-[#0e0a08]/85 backdrop-blur-md border border-[#c89b63]/50 text-[#c89b63]"
                  style={{ fontSize: "9px", padding: "10px 20px" }}
                >
                  {item.tag}
                </span>
              </div>

              {/* Content */}
              <div style={{ padding: "2rem" }}>
                <span className="block text-[10px] font-sans tracking-[0.22em] text-[#c89b63]/70 uppercase mb-2">
                  {item.label}
                </span>
                <h3 className="font-serif text-xl text-white mb-3 group-hover:text-[#e5b874] transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="font-sans text-sm text-white/55 leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <span className="font-serif text-lg text-[#e5b874]">
                    {item.price}
                  </span>
                  <span className="text-xs font-sans tracking-widest text-white/30 uppercase group-hover:text-[#c89b63] transition-colors duration-300">
                    Order →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
