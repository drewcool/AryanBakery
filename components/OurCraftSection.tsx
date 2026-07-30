"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";



export default function OurCraftSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  // 3D Tilt Card Refs
  const videoCardRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<HTMLDivElement | null>(null);
  const detailCardRef = useRef<HTMLDivElement | null>(null);

  // Video Ref & Controls state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);

  // Interactive 3D Anatomy Selector State
  const [activeTab, setActiveTab] = useState<number>(0);

  const anatomyTabs = [
    {
      id: "crust",
      step: "01",
      title: "Shatter-Crisp Exterior",
      shortTitle: "01. SHATTER-CRISP",
      subtitle: "210°C Hearth Maillard Caramelization",
      description:
        "Baked on stone decks with controlled steam injection, the outermost butter fat layers caramelize into a crystalline glaze. The result is an audible, shatter-crisp crunch that gives way to a tender, honeycombed interior.",
      specs: [
        "210°C Burst Steam",
        "Maillard Crystalline Glaze",
        "Audible Shatter Crust",
      ],
      quote: "A symphony of golden shatter that echoes across the café table.",
      highlightColor: "#dfb57b",
    },
    {
      id: "lamination",
      step: "02",
      title: "72 Normandy Butter Layers",
      shortTitle: "02. 72 LAYERS",
      subtitle: "84% AOP Pasture Butter • 12°C Sanctuary",
      description:
        "We import exclusive winter pasture butter from Isigny-Sainte-Mère, Normandy. Sheeted to sub-millimeter precision across 72 alternating strata in our cold lamination room, each layer creates a vapor barrier that lifts the dough during baking.",
      specs: [
        "84% Butterfat Normandy AOP",
        "12°C Controlled Sanctuary",
        "72 Alternating Strata",
      ],
      quote: "Butter is not an ingredient here; it is the structural architect.",
      highlightColor: "#c89b63",
    },
    {
      id: "crumb",
      step: "03",
      title: "Honeycomb Interior Crumb",
      shortTitle: "03. HONEYCOMB CRUMB",
      subtitle: "48-Hour Slow Cold Fermentation",
      description:
        "Time is our most prized ingredient. A 48-hour cold fermentation allows wild yeasts to develop complex organic acids, engineering an open geometric honeycomb crumb with delicate elastic webbing and an aroma of cultured sweet cream.",
      specs: [
        "48-Hour Cold Ferment",
        "Open Honeycomb Crumb",
        "Cultured Sweet Cream",
      ],
      quote: "Air, yeast, and patience woven into an edible golden textile.",
      highlightColor: "#e5b874",
    },
  ];

  // GSAP ScrollTrigger Entrance & Context setup
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Header Entrance Animation (Smooth Tilted Bottom)
      gsap.fromTo(
        ".craft-header-animate",
        { y: 75, opacity: 0, rotate: 5 },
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

      // Video & Anatomy Card Entrance (Smooth Tilted Bottom)
      gsap.fromTo(
        ".craft-showcase-animate",
        { y: 80, opacity: 0, rotate: 4 },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          duration: 1.35,
          ease: "power3.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: ".craft-showcase-animate",
            start: "top 85%",
          },
        }
      );


    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // GSAP 3D Flip animation when switching Anatomy tabs
  const handleTabChange = (index: number) => {
    if (index === activeTab) return;
    setActiveTab(index);

    if (detailCardRef.current) {
      gsap.fromTo(
        detailCardRef.current,
        { rotateY: 25, opacity: 0, scale: 0.95 },
        {
          rotateY: 0,
          opacity: 1,
          scale: 1,
          duration: 0.55,
          ease: "power3.out",
          overwrite: "auto",
        }
      );
    }
  };

  // GSAP 3D Magnetic Card Tilt on Mouse Move
  const handleCardMouseMove = (
    e: React.MouseEvent<HTMLDivElement>,
    ref: React.RefObject<HTMLDivElement | null>,
    tiltIntensity = 10
  ) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -tiltIntensity;
    const rotateY = ((x - centerX) / centerX) * tiltIntensity;

    gsap.to(el, {
      rotateX: rotateX,
      rotateY: rotateY,
      transformPerspective: 1200,
      duration: 0.4,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleCardMouseLeave = (
    ref: React.RefObject<HTMLDivElement | null>
  ) => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.7,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  // GSAP 3D Rotating Gold Seal on Hover
  const handleSealHover = () => {
    if (!sealRef.current) return;
    gsap.to(sealRef.current, {
      rotateY: "+=360",
      duration: 1.2,
      ease: "power2.inOut",
      overwrite: "auto",
    });
  };

  // Video control toggles
  const togglePlayPause = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const currentTab = anatomyTabs[activeTab];

  return (
    <section
      id="craft"
      ref={sectionRef}
      className="relative w-full bg-[#0e0a08] text-white py-32 md:py-48 overflow-hidden z-40 border-t border-white/10 font-sans"
      style={{
        paddingLeft: "clamp(24px, 7vw, 140px)",
        paddingRight: "clamp(24px, 7vw, 140px)",
      }}
    >
      {/* AMBIENT LUXURY GOLD GLOW ORBS IN BACKGROUND */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#c89b63]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-[30rem] h-[30rem] bg-[#e5b874]/10 rounded-full blur-[160px] pointer-events-none" />

      {/* =========================================================
          1. SECTION HEADLINE & STORYTELLING INTRODUCTION
         ========================================================= */}
      <div className="max-w-7xl mx-auto mb-20 md:mb-28">
        <div className="craft-header-animate inline-flex items-center gap-3 text-xs font-sans font-medium tracking-[0.28em] text-[#c89b63] uppercase mb-4">
          <span className="w-8 h-[1px] bg-[#c89b63]" />
          THE ART OF VIENNOISERIE • EST. 2024
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-7 craft-header-animate">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-normal tracking-tight text-white leading-[1.12]">
              Where Time, Butter <br />
              &amp; Steam{" "}
              <span className="font-serif italic font-normal text-[#e5b874]">
                Become Art.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 craft-header-animate flex flex-col sm:flex-row items-start sm:items-center gap-6 justify-between">

            {/* INTERACTIVE 3D ROTATING GOLD SEAL BADGE */}
            <div
              ref={sealRef}
              className="relative w-28 h-28 shrink-0 rounded-full border-2 border-[#c89b63] flex items-center justify-center cursor-pointer group bg-[#0e0a08]/80 backdrop-blur-md shadow-[0_0_30px_rgba(200,155,99,0.25)] transition-all duration-300 hover:shadow-[0_0_50px_rgba(200,155,99,0.5)]"
              style={{ transformStyle: "preserve-3d" }}
              title="Click or hover to rotate seal in 3D"
            >
              <div className="absolute inset-2 rounded-full border border-dashed border-[#c89b63]/50 animate-spin-slow pointer-events-none" />
              <div className="text-center">
                <span className="block text-[9px] font-sans tracking-[0.2em] text-[#c89b63] uppercase font-bold">
                  72 LAYERS
                </span>
                <span className="block text-sm font-serif italic text-white">
                  AOP
                </span>
                <span className="block text-[8px] font-mono text-white/60">
                  NORMANDY
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          2. THE HERO FEATURE: 3D GSAP VIDEO CARD & ANATOMY INSPECTOR
         ========================================================= */}
      <div className="max-w-7xl mx-auto mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT COLUMN (7 COLS): 3D GSAP MAGNETIC TILT VIDEO CARD */}
          <div
            ref={videoCardRef}
            onMouseMove={(e) => handleCardMouseMove(e, videoCardRef, 8)}
            onMouseLeave={() => handleCardMouseLeave(videoCardRef)}
            className="lg:col-span-7 craft-showcase-animate relative rounded-2xl overflow-hidden border border-[#c89b63]/30 hover:border-[#c89b63] transition-colors duration-500 shadow-[0_25px_60px_rgba(0,0,0,0.85)] group cursor-pointer aspect-[16/10] bg-[#16100c]"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* THE VIDEO ELEMENT FROM PUBLIC FOLDER */}
            <video
              ref={videoRef}
              src="/Croissant_resting_on_wooden_table_202607292040_gwr_video_mvp.mp4"
              autoPlay
              loop
              muted={isMuted}
              playsInline
              className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
            />

            {/* DARK VIGNETTE & CINEMATIC GRADIENT OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e0a08]/90 via-transparent to-[#0e0a08]/40 pointer-events-none" />

            {/* LAYER 2: FLOATING 3D ORNATE GOLD FRAME (with translateZ) */}
            <div
              className="absolute inset-5 border border-[#c89b63]/35 rounded-xl pointer-events-none transition-transform duration-500 group-hover:border-[#c89b63]/70"
              style={{ transform: "translateZ(30px)" }}
            />

            {/* TOP-LEFT: LUXURY STATUS BADGE (Floating 3D at translateZ 45px) */}
            <div
              className="absolute top-7 left-7 z-20 bg-[#0e0a08]/85 backdrop-blur-md border border-[#c89b63]/40 px-4 py-2 rounded-full flex items-center gap-2 shadow-lg"
              style={{ transform: "translateZ(45px)" }}
            >
              <span className="w-2 h-2 rounded-full bg-[#c89b63] animate-pulse" />
              <span className="text-[11px] font-sans font-medium tracking-[0.2em] text-white uppercase">
                HEARTH RESTING • 210°C
              </span>
            </div>

            {/* TOP-RIGHT: INTERACTIVE VIDEO CONTROLS (Floating 3D at translateZ 45px) */}
            <div
              className="absolute top-7 right-7 z-20 flex items-center gap-2"
              style={{ transform: "translateZ(45px)" }}
            >
              {/* PLAY / PAUSE BUTTON */}
              <button
                onClick={togglePlayPause}
                className="w-10 h-10 rounded-full bg-[#0e0a08]/80 hover:bg-[#c89b63] text-white hover:text-[#140b07] backdrop-blur-md border border-white/20 hover:border-[#c89b63] flex items-center justify-center transition-all duration-300 shadow-lg"
                title={isPlaying ? "Pause video" : "Play video"}
              >
                {isPlaying ? (
                  <svg
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <rect x="6" y="4" width="4" height="16" />
                    <rect x="14" y="4" width="4" height="16" />
                  </svg>
                ) : (
                  <svg
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <polygon points="5,3 19,12 5,21" />
                  </svg>
                )}
              </button>

              {/* MUTE / UNMUTE BUTTON */}
              <button
                onClick={toggleMute}
                className="w-10 h-10 rounded-full bg-[#0e0a08]/80 hover:bg-[#c89b63] text-white hover:text-[#140b07] backdrop-blur-md border border-white/20 hover:border-[#c89b63] flex items-center justify-center transition-all duration-300 shadow-lg"
                title={isMuted ? "Unmute audio" : "Mute audio"}
              >
                {isMuted ? (
                  <svg
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73 4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                  </svg>
                ) : (
                  <svg
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                  </svg>
                )}
              </button>
            </div>

            {/* BOTTOM: GLASSMORPHIC STORYTELLING CAPTION (Floating 3D at translateZ 50px) */}
            <div
              className="absolute bottom-7 left-7 right-7 z-20 bg-[#0e0a08]/80 backdrop-blur-md border border-white/10 py-5 px-8 md:py-6 md:px-10 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              style={{ transform: "translateZ(50px)" }}
            >
              <div>
                <span className="block text-xs font-serif italic text-[#e5b874] mb-1">
                  The French Normandy AOP Heritage
                </span>
                <p className="text-sm font-sans text-white/90 font-medium">
                  Fresh 72-layer croissant resting on rustic French oak timber.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-sans tracking-widest text-[#c89b63] uppercase shrink-0">
                <span>Hover for 3D Tilt</span>
                <span className="text-lg leading-none">↗</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (5 COLS): AESTHETIC PARAGRAPH */}
          <div className="lg:col-span-5 craft-showcase-animate flex flex-col justify-center gap-8 pl-2">
            <div className="border-l-2 border-[#c89b63]/60" style={{ paddingLeft: "2.5rem" }}>
              <span className="block text-xs font-sans tracking-[0.25em] text-[#c89b63] uppercase mb-4">
                The Ritual
              </span>
              <p className="font-serif font-light text-white/85 text-xl sm:text-2xl leading-relaxed">
                Every layer folded by hand. Every hour of rest, intentional.
                This is not baking — it is{" "}
                <em className="text-[#e5b874] not-italic font-normal">devotion made edible.</em>
              </p>
            </div>

            <div className="flex items-center gap-4 pl-8">
              <span className="w-8 h-[1px] bg-[#c89b63]/50" />
              <span className="text-xs font-mono tracking-widest text-white/40 uppercase">
                72 layers · 48 hours · one truth
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

