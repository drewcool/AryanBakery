"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import OurCraftSection from "@/components/OurCraftSection";
import MenuSection from "@/components/MenuSection";
import LocationsSection from "@/components/LocationsSection";
import StorySection from "@/components/StorySection";
import FooterSection from "@/components/FooterSection";


const TOTAL_FRAMES = 240;

const getFrameUrl = (index: number): string => {
  const paddedIndex = String(index).padStart(3, "0");
  return `/ezgif-1f72e74a0e364358-jpg/ezgif-frame-${paddedIndex}.jpg`;
};

const drawImageCover = (
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number
) => {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = canvasWidth / canvasHeight;

  let drawWidth = canvasWidth;
  let drawHeight = canvasHeight;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasRatio > imgRatio) {
    drawHeight = canvasWidth / imgRatio;
    offsetY = (canvasHeight - drawHeight) / 2;
  } else {
    drawWidth = canvasHeight * imgRatio;
    offsetX = (canvasWidth - drawWidth) / 2;
  }

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
};

const animateStageGSAP = (
  el: HTMLElement | null,
  p: number,
  start: number,
  peakStart: number,
  peakEnd: number,
  end: number
) => {
  if (!el) return;
  let targetOpacity = 0;
  let targetY = 25;

  if (p >= start && p <= end) {
    if (p < peakStart) {
      const t = peakStart > start ? (p - start) / (peakStart - start) : 1;
      targetOpacity = t;
      targetY = 25 * (1 - t);
    } else if (p <= peakEnd) {
      targetOpacity = 1;
      targetY = 0;
    } else {
      const t = end > peakEnd ? (p - peakEnd) / (end - peakEnd) : 1;
      targetOpacity = 1 - t;
      targetY = -25 * t;
    }
  }

  const clampedOpacity = Math.max(0, Math.min(1, targetOpacity));
  gsap.to(el, {
    opacity: clampedOpacity,
    y: targetY,
    duration: 0.45,
    ease: "power2.out",
    overwrite: "auto",
  });
  el.style.pointerEvents = clampedOpacity > 0.25 ? "auto" : "none";
};

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const targetFrameRef = useRef<number>(1);
  const currentFrameRef = useRef<number>(1);

  // GSAP animation & DOM refs
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const stage1Ref = useRef<HTMLDivElement | null>(null);
  const stage2Ref = useRef<HTMLDivElement | null>(null);
  const stage3Ref = useRef<HTMLDivElement | null>(null);
  const stage4Ref = useRef<HTMLDivElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);

  // Prevents renderLoop from fighting with the entrance animation and causing flicker
  const entranceAnimationDoneRef = useRef<boolean>(false);

  const [loadingPercent, setLoadingPercent] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  useEffect(() => {
    let animationFrameId: number;
    let loadedCount = 0;

    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const homeSection = document.getElementById("home");
      const homeScrollHeight = homeSection
        ? homeSection.offsetHeight - window.innerHeight
        : window.innerHeight * 5;
      const heroProgress =
        homeScrollHeight > 0
          ? Math.max(0, Math.min(1, scrollTop / homeScrollHeight))
          : 0;
      targetFrameRef.current = 1 + heroProgress * (TOTAL_FRAMES - 1);

      const totalScrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const overallProgress =
        totalScrollHeight > 0
          ? Math.max(0, Math.min(1, scrollTop / totalScrollHeight))
          : 0;
      if (progressLineRef.current) {
        progressLineRef.current.style.width = `${Math.round(
          overallProgress * 100
        )}%`;
      }
    };

    const runEntranceAnimation = () => {
      const initialScrollTop =
        window.scrollY || document.documentElement.scrollTop;

      // If user refreshed while already scrolled down, skip entrance animation so there is no jump
      if (initialScrollTop > 100) {
        entranceAnimationDoneRef.current = true;
        if (headerRef.current) {
          gsap.set(headerRef.current, { y: 0, opacity: 1 });
        }
        if (loaderRef.current) {
          gsap.to(loaderRef.current, {
            opacity: 0,
            duration: 0.6,
            onComplete: () => setIsLoaded(true),
          });
        }
        return;
      }

      if (loaderRef.current) {
        gsap.to(loaderRef.current, {
          opacity: 0,
          duration: 0.75,
          ease: "power2.inOut",
          onComplete: () => {
            setIsLoaded(true);
            // Smoothly animate in Header without flickering
            if (headerRef.current) {
              gsap.to(headerRef.current, {
                y: 0,
                opacity: 1,
                duration: 1.1,
                ease: "power3.out",
              });
            }
            // Smoothly animate in Stage 1 without conflicting with renderLoop
            if (stage1Ref.current) {
              gsap.to(stage1Ref.current, {
                y: 0,
                opacity: 1,
                duration: 1.25,
                delay: 0.15,
                ease: "power3.out",
                onComplete: () => {
                  entranceAnimationDoneRef.current = true;
                },
              });
            } else {
              entranceAnimationDoneRef.current = true;
            }
          },
        });
      }
    };

    const preloadImages = () => {
      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const img = new Image();
        img.src = getFrameUrl(i);
        img.onload = () => {
          imagesRef.current[i - 1] = img;
          loadedCount++;
          const percent = Math.round((loadedCount / TOTAL_FRAMES) * 100);
          setLoadingPercent(percent);

          if (i === 1) {
            handleScroll();
          }

          if (loadedCount === TOTAL_FRAMES) {
            runEntranceAnimation();
          }
        };
        img.onerror = () => {
          loadedCount++;
          if (loadedCount === TOTAL_FRAMES) {
            runEntranceAnimation();
          }
        };
      }
    };

    const renderLoop = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          const diff = targetFrameRef.current - currentFrameRef.current;
          if (Math.abs(diff) > 0.001) {
            currentFrameRef.current += diff * 0.12;
          } else {
            currentFrameRef.current = targetFrameRef.current;
          }

          const frameIndex = Math.max(
            1,
            Math.min(TOTAL_FRAMES, Math.round(currentFrameRef.current))
          );

          // Calculate normalized scroll progress p from 0 to 1
          const p = (currentFrameRef.current - 1) / (TOTAL_FRAMES - 1);

          // ONLY run scroll animations on Stage 1 AFTER entrance animation finishes to prevent flickering!
          if (entranceAnimationDoneRef.current) {
            animateStageGSAP(stage1Ref.current, p, 0.0, 0.0, 0.18, 0.26);
          }
          animateStageGSAP(stage2Ref.current, p, 0.22, 0.28, 0.45, 0.52);
          animateStageGSAP(stage3Ref.current, p, 0.48, 0.54, 0.72, 0.78);
          animateStageGSAP(stage4Ref.current, p, 0.74, 0.82, 1.0, 1.0);


          let imgToDraw = imagesRef.current[frameIndex - 1];
          if (!imgToDraw) {
            for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
              if (
                frameIndex - 1 - offset >= 0 &&
                imagesRef.current[frameIndex - 1 - offset]
              ) {
                imgToDraw = imagesRef.current[frameIndex - 1 - offset];
                break;
              }
              if (
                frameIndex - 1 + offset < TOTAL_FRAMES &&
                imagesRef.current[frameIndex - 1 + offset]
              ) {
                imgToDraw = imagesRef.current[frameIndex - 1 + offset];
                break;
              }
            }
          }

          if (imgToDraw && imgToDraw.naturalWidth > 0) {
            const dpr = window.devicePixelRatio || 1;
            const width = window.innerWidth;
            const height = window.innerHeight;

            if (
              canvas.width !== Math.round(width * dpr) ||
              canvas.height !== Math.round(height * dpr)
            ) {
              canvas.width = Math.round(width * dpr);
              canvas.height = Math.round(height * dpr);
            }

            drawImageCover(ctx, imgToDraw, canvas.width, canvas.height);
          }
        }
      }

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    preloadImages();
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    animationFrameId = requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <main className="relative w-full bg-[#0e0a08] font-sans text-white">
      {/* =========================================================
          LUXURY FULLSCREEN GSAP LOADER (Inspired by CAVO COFFEE)
         ========================================================= */}
      {!isLoaded && (
        <div
          ref={loaderRef}
          className="fixed inset-0 z-[100] bg-[#0e0a08] flex flex-col items-center justify-center text-white px-6"
        >
          <div className="flex flex-col items-center text-center">
            <span className="text-4xl md:text-5xl font-serif font-bold tracking-wider text-white mb-2">
              ARYAN BAKERY
            </span>
            <span className="text-xs font-sans tracking-[0.3em] text-[#c89b63] uppercase mb-8">
              Artisan Viennoiserie • Est. 2024
            </span>

            <div className="w-64 md:w-80 h-1 bg-white/10 rounded-full overflow-hidden mb-4">
              <div
                className="h-full bg-[#c89b63] transition-all duration-200"
                style={{ width: `${loadingPercent}%` }}
              />
            </div>

            <span className="text-xs font-mono text-white/60">
              Laminating 72 Layers... {loadingPercent}%
            </span>
          </div>
        </div>
      )}

      {/* =========================================================
          FIXED HEADER WITH GUARANTEED LEFT/RIGHT PADDING & BOTTOM PROGRESS LINE
         ========================================================= */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#0e0a08]/85 backdrop-blur-md border-b border-white/10">
        <header
          ref={headerRef}
          className="w-full flex items-center justify-between py-6"
          style={{
            paddingLeft: "clamp(48px, 9vw, 140px)",
            paddingRight: "clamp(48px, 9vw, 140px)",
            opacity: 0,
            transform: "translateY(-30px)",
          }}
        >
          <a href="#" className="flex flex-col group">
            <span className="text-2xl sm:text-3xl font-serif font-bold tracking-wide text-white group-hover:text-[#c89b63] transition-colors whitespace-nowrap">
              AryanBakery
            </span>
            <span className="text-[10px] font-sans tracking-[0.3em] text-[#c89b63] uppercase -mt-1">
              Artisan Viennoiserie
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-10 text-xs font-sans font-medium tracking-[0.2em] uppercase text-white/80">
            <a href="#home" className="hover:text-[#c89b63] transition-colors">
              Home
            </a>
            <a href="#craft" className="hover:text-[#c89b63] transition-colors">
              Our Craft
            </a>
            <a href="#menu" className="hover:text-[#c89b63] transition-colors">
              Menu
            </a>
            <a
              href="#locations"
              className="hover:text-[#c89b63] transition-colors"
            >
              Locations
            </a>
            <a href="#story" className="hover:text-[#c89b63] transition-colors">
              Our Story
            </a>
          </nav>

          {/* AESTHETIC COMPACT GOLD-OUTLINE ORDER NOW BUTTON */}
          <a
            href="#order"
            className="border border-[#c89b63]/60 hover:bg-[#c89b63] text-[#c89b63] hover:text-[#0e0a08] transition-all duration-300 font-sans font-semibold uppercase tracking-[0.2em] rounded-full shrink-0"
            style={{
              padding: "8px 22px",
              fontSize: "11px",
            }}
          >
            Order Now
          </a>
        </header>

        {/* PROGRESS / LOADING LINE DIRECTLY ON BOTTOM BORDER OF HEADER */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10 overflow-hidden">
          <div
            ref={progressLineRef}
            className="h-full bg-[#c89b63] transition-all duration-75"
            style={{ width: "0%" }}
          />
        </div>
      </div>

      {/* =========================================================
          HERO SECTION (600vh scrollable sequence for Croissant 3D canvas)
         ========================================================= */}
      <section id="home" className="relative w-full h-[600vh]">
        {/* STICKY FULLSCREEN VIEWPORT */}
        <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-[#0e0a08] flex items-center justify-center">
          {/* 3D CROISSANT CANVAS SEQUENCE */}
          <canvas
            ref={canvasRef}
            className="w-full h-full block object-cover relative z-10"
          />

          {/* LUXURY GRADIENT VIGNETTE FOR LEFT-COLUMN TEXT READABILITY */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0e0a08] via-[#0e0a08]/85 to-transparent z-20 pointer-events-none" />

          {/* =========================================================
            STAGE 1: HERO BANNER (With guaranteed 140px Left Margin & no flicker)
           ========================================================= */}
          <div
            ref={stage1Ref}
            className="absolute inset-0 z-30 flex flex-col justify-center w-full"
            style={{
              paddingLeft: "clamp(48px, 9vw, 140px)",
              paddingRight: "60px",
              opacity: 0,
              transform: "translateY(35px)",
            }}
          >
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-3 text-xs font-sans font-medium tracking-[0.25em] text-[#c89b63] uppercase mb-4">
                <span className="w-8 h-[1px] bg-[#c89b63]" />
                Sip. Savor. Stay. • Exclusive Batch
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-normal tracking-tight text-white leading-[1.12] mb-5">
                Welcome to <br />
                <span className="font-serif italic font-normal text-[#e5b874]">
                  AryanBakery
                </span>
                <br />
                The{" "}
                <span
                  className="inline-block bg-[#c89b63] text-[#140b07] font-sans font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl align-middle mx-1.5 shadow-xl"
                  style={{ padding: "6px 18px", borderRadius: "6px" }}
                >
                  72-Layer
                </span>{" "}
                Croissant.
              </h1>

              <p
                className="font-sans font-light text-white/80 leading-relaxed mb-9"
                style={{ fontSize: "17px", maxWidth: "460px" }}
              >
                Hand-laminated with imported French Normandy butter and baked
                golden fresh every morning. Experience our legendary shatter-crisp
                crust and honeycomb crumb.
              </p>

              {/* HIGH-END RESTAURANT BUTTONS WITH 48PX HORIZONTAL PADDING */}
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="#order"
                  className="inline-flex items-center justify-center bg-[#c89b63] hover:bg-[#dfb57b] text-[#140b07] transition-all duration-300 font-sans font-bold uppercase transform hover:-translate-y-0.5"
                  style={{
                    padding: "18px 48px",
                    borderRadius: "6px",
                    fontSize: "14px",
                    letterSpacing: "0.2em",
                    boxShadow: "0 12px 30px rgba(200, 155, 99, 0.35)",
                  }}
                >
                  Explore Menu
                </a>

                <a
                  href="#story"
                  className="inline-flex items-center justify-center bg-transparent hover:bg-white text-white hover:text-[#140b07] transition-all duration-300 font-sans font-bold uppercase transform hover:-translate-y-0.5"
                  style={{
                    padding: "18px 48px",
                    borderRadius: "6px",
                    border: "2px solid rgba(255, 255, 255, 0.65)",
                    fontSize: "14px",
                    letterSpacing: "0.2em",
                  }}
                >
                  Our Story
                </a>
              </div>
            </div>

            <div
              className="absolute bottom-10 flex items-center gap-3 text-xs font-sans tracking-widest uppercase text-white/60 animate-pulse"
              style={{ left: "clamp(48px, 9vw, 140px)" }}
            >
              <span>Scroll to Explore The Craft</span>
              <span className="text-[#c89b63]">↓</span>
            </div>
          </div>

          {/* =========================================================
            STAGE 2: THE 72-LAYER CRAFTSMANSHIP
           ========================================================= */}
          <div
            ref={stage2Ref}
            className="absolute inset-0 z-30 flex flex-col justify-center w-full pointer-events-none opacity-0"
            style={{
              paddingLeft: "clamp(48px, 9vw, 140px)",
              paddingRight: "60px",
            }}
          >
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-3 text-xs font-sans font-medium tracking-[0.25em] text-[#c89b63] uppercase mb-4">
                <span className="w-8 h-[1px] bg-[#c89b63]" />
                Mastered Technique
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-normal tracking-tight text-white leading-tight mb-5">
                72 Folds of Pure <br />
                <span
                  className="inline-block bg-[#c89b63] text-[#140b07] font-sans font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl align-middle my-1 shadow-xl"
                  style={{ padding: "6px 18px", borderRadius: "6px" }}
                >
                  Normandy Butter
                </span>
              </h2>

              <p
                className="font-sans font-light text-white/80 leading-relaxed mb-8"
                style={{ fontSize: "17px", maxWidth: "460px" }}
              >
                Every AryanBakery croissant is sheeted, rested, and folded in our
                temperature-controlled lamination room over a 48-hour slow
                fermentation cycle.
              </p>

              <blockquote className="border-l-2 border-[#c89b63] pl-5 text-base font-serif italic text-white/80">
                &ldquo;A symphony of butter, steam, and golden shatter.&rdquo;
              </blockquote>
            </div>
          </div>

          {/* =========================================================
            STAGE 3: THE GOLDEN HONEYCOMB INTERIOR
           ========================================================= */}
          <div
            ref={stage3Ref}
            className="absolute inset-0 z-30 flex flex-col justify-center w-full pointer-events-none opacity-0"
            style={{
              paddingLeft: "clamp(48px, 9vw, 140px)",
              paddingRight: "60px",
            }}
          >
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-3 text-xs font-sans font-medium tracking-[0.25em] text-[#c89b63] uppercase mb-4">
                <span className="w-8 h-[1px] bg-[#c89b63]" />
                Sensory Perfection
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-normal tracking-tight text-white leading-tight mb-5">
                Shatter-Crisp Crust. <br />
                <span
                  className="inline-block bg-[#c89b63] text-[#140b07] font-sans font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl align-middle my-1 shadow-xl"
                  style={{ padding: "6px 18px", borderRadius: "6px" }}
                >
                  Honeycomb Crumb
                </span>
              </h2>

              <p
                className="font-sans font-light text-white/80 leading-relaxed mb-8"
                style={{ fontSize: "17px", maxWidth: "460px" }}
              >
                Baked at precisely 210°C to achieve our signature caramelized
                mahogany finish, releasing an intoxicating aroma of cultured cream
                and toasted wheat.
              </p>

              <div className="grid grid-cols-3 gap-6 max-w-sm border-t border-white/20 pt-5">
                <div>
                  <div className="text-2xl md:text-3xl font-serif font-bold text-[#c89b63] mb-1">
                    72
                  </div>
                  <div className="text-[11px] uppercase tracking-widest text-white/70 font-sans">
                    Layers
                  </div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-serif font-bold text-[#c89b63] mb-1">
                    48h
                  </div>
                  <div className="text-[11px] uppercase tracking-widest text-white/70 font-sans">
                    Ferment
                  </div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-serif font-bold text-[#c89b63] mb-1">
                    210°C
                  </div>
                  <div className="text-[11px] uppercase tracking-widest text-white/70 font-sans">
                    Precision
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================
            STAGE 4: CALL TO ACTION / SIGNATURE
           ========================================================= */}
          <div
            ref={stage4Ref}
            className="absolute inset-0 z-30 flex flex-col justify-center w-full pointer-events-none opacity-0"
            style={{
              paddingLeft: "clamp(48px, 9vw, 140px)",
              paddingRight: "60px",
            }}
          >
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-3 text-xs font-sans font-medium tracking-[0.25em] text-[#c89b63] uppercase mb-4">
                <span className="w-8 h-[1px] bg-[#c89b63]" />
                Morning Ritual
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-normal tracking-tight text-white leading-tight mb-5">
                Taste the AryanBakery <br />
                <span
                  className="inline-block bg-[#c89b63] text-[#140b07] font-sans font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl align-middle my-1 shadow-xl"
                  style={{ padding: "6px 18px", borderRadius: "6px" }}
                >
                  Signature Batch
                </span>
              </h2>

              <p
                className="font-sans font-light text-white/80 leading-relaxed mb-8"
                style={{ fontSize: "17px", maxWidth: "460px" }}
              >
                Available daily in limited batches at our flagship bakery. Reserve
                your fresh box of warm croissants online for morning collection.
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="#order"
                  className="inline-flex items-center justify-center bg-[#c89b63] hover:bg-[#dfb57b] text-[#140b07] transition-all duration-300 font-sans font-bold uppercase transform hover:-translate-y-0.5"
                  style={{
                    padding: "18px 48px",
                    borderRadius: "6px",
                    fontSize: "14px",
                    letterSpacing: "0.2em",
                    boxShadow: "0 12px 30px rgba(200, 155, 99, 0.35)",
                  }}
                >
                  Reserve a Box
                </a>

                <a
                  href="#flagship"
                  className="inline-flex items-center justify-center bg-transparent hover:bg-white text-white hover:text-[#140b07] transition-all duration-300 font-sans font-bold uppercase transform hover:-translate-y-0.5"
                  style={{
                    padding: "18px 48px",
                    borderRadius: "6px",
                    border: "2px solid rgba(255, 255, 255, 0.65)",
                    fontSize: "14px",
                    letterSpacing: "0.2em",
                  }}
                >
                  Flagship Location
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          OUR CRAFT SECTION (Modular standalone component)
         ========================================================= */}
      <OurCraftSection />

      {/* =========================================================
          MENU SECTION
         ========================================================= */}
      <MenuSection />

      {/* =========================================================
          LOCATIONS SECTION
         ========================================================= */}
      <LocationsSection />

      {/* =========================================================
          OUR STORY SECTION
         ========================================================= */}
      <StorySection />

      {/* =========================================================
          FOOTER SECTION
         ========================================================= */}
      <FooterSection />
    </main>
  );
}
