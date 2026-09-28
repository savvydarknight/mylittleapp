import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getHeroSlides } from "../../lib/supabase-queries";
import HeroSliderSkeleton from "../skeletons/HeroSliderSkeleton";
import { cn } from "../../utils";

export default function HeroSlider() {
  const [slides, setSlides]     = useState([]);
  const [loading, setLoading]   = useState(true);
  const [idx, setIdx]           = useState(1);
  const [animated, setAnimated] = useState(true);
  const timerRef    = useRef(null);
  const touchStartX = useRef(0);

  useEffect(() => {
    getHeroSlides().then(setSlides).catch(console.error).finally(() => setLoading(false));
  }, []);

  // ── All hooks must come before any conditional return ──────────────────────

  const jump = useCallback((n) => { setAnimated(true); setIdx(n); }, []);
  const next = useCallback(() => jump(idx + 1), [idx, jump]);
  const prev = useCallback(() => jump(idx - 1), [idx, jump]);

  const startTimer = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(next, 6000);
  }, [next]);

  useEffect(() => {
    if (!slides.length) return;
    startTimer();
    return () => clearInterval(timerRef.current);
  }, [startTimer, slides.length]);

  useEffect(() => {
    if (!slides.length) return;
    const fn = () => document.hidden
      ? clearInterval(timerRef.current)
      : startTimer();
    document.addEventListener("visibilitychange", fn);
    return () => document.removeEventListener("visibilitychange", fn);
  }, [startTimer, slides.length]);

  // ── Safe to return early now that all hooks are declared ──────────────────
  if (loading) return <HeroSliderSkeleton />;
  if (!slides.length) return null;

  const extended  = [slides.at(-1), ...slides, slides[0]];
  const realIdx   = idx === 0
    ? slides.length - 1
    : idx === extended.length - 1
      ? 0
      : idx - 1;

  const onTransitionEnd = () => {
    if (idx === 0) { setAnimated(false); setIdx(slides.length); }
    else if (idx === extended.length - 1) { setAnimated(false); setIdx(1); }
  };

  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd   = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) { diff > 0 ? next() : prev(); startTimer(); }
  };

  return (
    <section
      className="relative w-full overflow-hidden rounded-2xl shadow-xl"
      aria-label="Featured promotions"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      style={{ aspectRatio: "21/10" }}>

      {/* Track */}
      <div
        className="flex h-full will-change-transform"
        style={{
          transform: `translateX(-${idx * 100}%)`,
          transition: animated ? "transform 750ms cubic-bezier(0.25,1,0.5,1)" : "none",
        }}
        onTransitionEnd={onTransitionEnd}>
        {extended.map((slide, i) => (
          <div key={i} className="flex-none w-full h-full relative">
            <img
              src={slide.img}
              alt={slide.headline}
              className="absolute inset-0 w-full h-full object-cover"
              loading={i === 1 ? "eager" : "lazy"}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 lg:px-20">
              {slide.badge && (
                <span className="badge bg-amber-400 text-brand-900 font-bold text-xs px-3 py-1 self-start mb-3">
                  {slide.badge}
                </span>
              )}
              <h2 className="font-display font-black text-white text-2xl sm:text-4xl lg:text-6xl leading-tight max-w-2xl drop-shadow-lg">
                {slide.headline}
              </h2>
              {slide.subtext && (
                <p className="text-gray-200 text-sm sm:text-lg mt-2 max-w-xl drop-shadow">{slide.subtext}</p>
              )}
              {slide.ctas?.length > 0 && (
                <div className="flex flex-wrap gap-3 mt-5">
                  {slide.ctas.map((cta, ci) => (
                    <Link
                      key={ci}
                      to={cta.link}
                      className={cn(
                        "px-5 py-2.5 rounded-full font-semibold text-sm transition-all shadow-lg",
                        ci === 0
                          ? "bg-amber-400 hover:bg-amber-300 text-brand-900"
                          : "bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-sm"
                      )}>
                      {cta.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={() => { prev(); startTimer(); }}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/30 hover:bg-black/60 text-white rounded-full flex items-center justify-center transition hidden sm:flex z-10">
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={() => { next(); startTimer(); }}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/30 hover:bg-black/60 text-white rounded-full flex items-center justify-center transition hidden sm:flex z-10">
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => { jump(i + 1); startTimer(); }}
            aria-label={`Slide ${i + 1}`}
            className={cn(
              "rounded-full transition-all duration-500",
              i === realIdx ? "bg-white w-6 h-1.5" : "bg-white/40 w-1.5 h-1.5"
            )}
          />
        ))}
      </div>

      {/* Counter */}
      <div className="absolute top-4 right-4 bg-black/30 text-white text-xs font-semibold px-2.5 py-1 rounded-full z-10 hidden sm:block">
        {realIdx + 1} / {slides.length}
      </div>
    </section>
  );
}
