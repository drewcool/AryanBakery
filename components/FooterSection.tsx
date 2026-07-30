"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function FooterSection() {
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-animate",
        { y: 65, opacity: 0, rotate: 4 },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          duration: 1.25,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 88%",
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative w-full bg-[#0e0a08] text-white border-t border-white/10 overflow-hidden font-sans z-40"
      style={{
        paddingLeft: "clamp(24px, 7vw, 140px)",
        paddingRight: "clamp(24px, 7vw, 140px)",
        marginTop: "8rem",
        paddingTop: "5rem",
        paddingBottom: "3rem",
      }}
    >
      {/* Subtle ambient warm glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#c89b63]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* =========================================================
            MAIN 5-COLUMN FOOTER GRID (Exact Cavo Coffee Alignment)
           ========================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-16 items-start">
          {/* COL 1: Center-aligned Brand & Socials (Exact Cavo Style) */}
          <div className="footer-animate flex flex-col items-center text-center sm:col-span-2 lg:col-span-1">
            <a
              href="#home"
              className="inline-flex flex-col items-center group mb-3"
            >
              <span className="text-2xl font-serif font-bold tracking-wider text-white group-hover:text-[#c89b63] transition-colors">
                AryanBakery
              </span>
              <span className="text-[9px] font-sans tracking-[0.28em] text-[#c89b63] uppercase mt-0.5">
                Artisan Viennoiserie
              </span>
            </a>

            <span className="text-[10px] font-sans tracking-[0.25em] text-white/60 uppercase mb-5">
              BAKE. LAYER. SAVOR.
            </span>

            {/* Social Icons row (ig, fb, location pin) */}
            <div className="flex items-center justify-center gap-3 text-white/70">
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-[#c89b63] hover:text-[#c89b63] transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-[#c89b63] hover:text-[#c89b63] transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                </svg>
              </a>
              <a
                href="#locations"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-[#c89b63] hover:text-[#c89b63] transition-colors"
                aria-label="Location"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </a>
            </div>
          </div>

          {/* COL 2: QUICK LINKS */}
          <div className="footer-animate text-left">
            <span className="block text-[11px] font-sans font-bold tracking-[0.2em] text-[#c89b63] uppercase mb-5">
              QUICK LINKS
            </span>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/75">
              <li>
                <a
                  href="#home"
                  className="hover:text-[#c89b63] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#menu"
                  className="hover:text-[#c89b63] transition-colors"
                >
                  Menu
                </a>
              </li>
              <li>
                <a
                  href="#story"
                  className="hover:text-[#c89b63] transition-colors"
                >
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="#locations"
                  className="hover:text-[#c89b63] transition-colors"
                >
                  Locations
                </a>
              </li>
              <li>
                <a
                  href="#order"
                  className="hover:text-[#c89b63] transition-colors"
                >
                  Shop
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-[#c89b63] transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* COL 3: CUSTOMER CARE */}
          <div className="footer-animate text-left">
            <span className="block text-[11px] font-sans font-bold tracking-[0.2em] text-[#c89b63] uppercase mb-5">
              CUSTOMER CARE
            </span>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/75">
              <li>
                <a href="#" className="hover:text-[#c89b63] transition-colors">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#c89b63] transition-colors">
                  Delivery
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#c89b63] transition-colors">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#c89b63] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#c89b63] transition-colors">
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* COL 4: CONTACT US */}
          <div className="footer-animate text-left">
            <span className="block text-[11px] font-sans font-bold tracking-[0.2em] text-[#c89b63] uppercase mb-5">
              CONTACT US
            </span>
            <ul className="space-y-3 text-xs sm:text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <span className="text-[#c89b63] shrink-0">📍</span>
                <span>Bandra West, Mumbai</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-[#c89b63] shrink-0">📞</span>
                <span>+91 (22) 2640 7272</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-[#c89b63] shrink-0">✉</span>
                <span>hello@aryanbakery.in</span>
              </li>
            </ul>
          </div>

          {/* COL 5: OPENING HOURS */}
          <div className="footer-animate text-left">
            <span className="block text-[11px] font-sans font-bold tracking-[0.2em] text-[#c89b63] uppercase mb-5">
              OPENING HOURS
            </span>
            <div className="space-y-3 text-xs sm:text-sm text-white/75">
              <div>
                <p className="font-semibold text-white/90">Monday – Friday</p>
                <p className="text-white/60">7:00 AM – 10:00 PM</p>
              </div>
              <div>
                <p className="font-semibold text-white/90">Saturday – Sunday</p>
                <p className="text-white/60">7:00 AM – 11:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================
            BOTTOM COPYRIGHT BAR (Exact Cavo Style)
           ========================================================= */}
        <div className="border-t border-white/10 pt-6 text-center text-xs font-sans text-white/45 tracking-wider">
          <p>
            &copy; {new Date().getFullYear()} AryanBakery. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
