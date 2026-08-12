import { useState, useRef, useEffect, useCallback } from "react";
import { useI18n } from "./I18nContext.jsx";
import { motion, AnimatePresence } from "framer-motion";

const images = [
  "/images/web.jpg","/images/mobile.jpg","/images/ai.jpg",
  "/images/cloud.jpg","/images/database.jpg","/images/qa.jpg","/images/consulting.jpg"
];

export default function Services() {
  const { t, dir } = useI18n();
  const [current, setCurrent] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [direction, setDirection] = useState(0);
  const [burst, setBurst] = useState(null);
  const total = 7;
  const list = t("services.list") || [];

  const goTo = useCallback((index, clickX, clickY) => {
    if (index < 0) index = total - 1;
    if (index >= total) index = 0;
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
    setTranslateX(0);
    if (clickX !== undefined && clickY !== undefined) {
      setBurst({ x: clickX, y: clickY });
      setTimeout(() => setBurst(null), 600);
    }
  }, [current, total]);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const handleStart = (clientX) => { setIsDragging(true); setStartX(clientX); };
  const handleMove = (clientX) => { if (!isDragging) return; setTranslateX(clientX - startX); };
  const handleEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (translateX > 80) prev(); else if (translateX < -80) next();
    setTranslateX(0);
  };

  const variants = {
    enter: (d) => ({ rotateY: d > 0 ? 90 : -90, opacity: 0, scale: 0.8 }),
    center: { rotateY: 0, opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
    exit: (d) => ({ rotateY: d > 0 ? -90 : 90, opacity: 0, scale: 0.8, transition: { duration: 0.6, ease: "easeIn" } }),
  };

  const svc = list[current] || {};

  return (
    <section id="services" className="relative w-full h-screen overflow-hidden bg-egos-dark">
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold gradient-text">{t("services.title")}</h2>
      </div>
      <div className="slide-counter"><span>{String(current+1).padStart(2,"0")}</span> / {String(total).padStart(2,"0")}</div>

      <div className="relative w-full h-full" style={{ perspective: "1200px" }}
        onMouseDown={(e) => handleStart(e.clientX)}
        onMouseMove={(e) => handleMove(e.clientX)}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={(e) => handleStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX)}
        onTouchEnd={handleEnd}
      >
        <AnimatePresence custom={direction} mode="wait">
          <motion.div key={current} custom={direction} variants={variants} initial="enter" animate="center" exit="exit"
            className="service-slide" style={{ transformStyle: "preserve-3d", transform: `translateX(${translateX}px)`, cursor: isDragging ? "grabbing" : "grab" }}>
            <div className="service-slide-bg" style={{ backgroundImage: `url(${images[current]})` }} />
            <div className="service-slide-overlay" />
            <div className="service-slide-content">
              <div className="glass-card p-8 md:p-12 mx-4 neon-glow">
                <div className="service-icon-glow"><i className={`fa-solid ${svc.icon || "fa-code"}`} /></div>
                <h3 className="text-3xl md:text-5xl font-bold mb-4 gradient-text">{svc.title || ""}</h3>
                <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">{svc.desc || ""}</p>
              </div>
            </div>
            <div className="absolute inset-4 md:inset-8 border border-egos-cyan/20 rounded-2xl pointer-events-none" />
            <div className="absolute inset-4 md:inset-8 border border-egos-purple/10 rounded-2xl pointer-events-none blur-sm" />
          </motion.div>
        </AnimatePresence>

        {burst && <div className="particle-burst" style={{ left: burst.x - 50, top: burst.y - 50 }} />}

        <button onClick={(e) => goTo(current - 1, e.clientX, e.clientY)} className="slider-nav-btn" style={{ [dir === "rtl" ? "right" : "left"]: "20px" }}>
          <i className={`fa-solid fa-chevron-${dir === "rtl" ? "right" : "left"}`} />
        </button>
        <button onClick={(e) => goTo(current + 1, e.clientX, e.clientY)} className="slider-nav-btn" style={{ [dir === "rtl" ? "left" : "right"]: "20px" }}>
          <i className={`fa-solid fa-chevron-${dir === "rtl" ? "left" : "right"}`} />
        </button>

        <div className="slider-dots">
          {Array.from({ length: total }).map((_, i) => (
            <button key={i} onClick={(e) => goTo(i, e.clientX, e.clientY)} className={`slider-dot ${i === current ? "active" : ""}`} aria-label={`Go to slide ${i+1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
