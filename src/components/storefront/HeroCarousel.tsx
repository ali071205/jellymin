"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const HERO_SLIDES = [
  {
    title: "Little Stars,\nBig Style.",
    subtitle: "Playful, breathable outfits crafted for boys and girls.",
    cta: "Shop Collection",
    href: "/#products",
    image: encodeURI("/images/WhatsApp Image 2026-11-21 at 3.50.49 PM.jpeg"),
  },
  {
    title: "Made for\nPlayground Days.",
    subtitle: "Graphic tees, hoodies, and easy-move joggers for boys.",
    cta: "Shop Boys",
    href: "/collections/boys",
    image: encodeURI("/images/WhatsApp Image 2026-11-21 at 3.50.49 PM (1).jpeg"),
  },
  {
    title: "Bright Fits,\nHappy Moments.",
    subtitle: "Soft cotton layers and everyday favourites for girls.",
    cta: "Shop Girls",
    href: "/collections/girls",
    image: encodeURI("/images/WhatsApp Image 2026-11-21 at 3.55.34 PM.jpeg"),
  },
];

function BrandDoodles() {
  return (
    <div className="brand-doodles" aria-hidden="true">
      <svg className="doodle-crown" viewBox="0 0 64 42" fill="none">
        <path
          d="M6 34L4 12L20 22L32 6L44 22L60 12L58 34H6Z"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="5" r="2.5" fill="currentColor" />
      </svg>
      <svg className="doodle-star" viewBox="0 0 40 40" fill="none">
        <path
          d="M20 3L24 15L37 20L24 25L20 37L16 25L3 20L16 15L20 3Z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function HeroCarousel() {
  const [heroIndex, setHeroIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[heroIndex] ?? HERO_SLIDES[0]!;

  const handleHeroTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleHeroTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (typeof endX === "number") {
      const diff = endX - touchStartX.current;
      if (Math.abs(diff) > 40) {
        setHeroIndex((prev) =>
          diff < 0
            ? (prev + 1) % HERO_SLIDES.length
            : (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
        );
      }
    }
    touchStartX.current = null;
  };

  return (
    <section
      className="editorial-hero"
      aria-label="Featured collections"
      onTouchStart={handleHeroTouchStart}
      onTouchEnd={handleHeroTouchEnd}
    >
      <div className="editorial-hero-content">
        <BrandDoodles />
        <h1>
          {currentSlide.title.split("\n").map((line, idx) => (
            <span key={line}>
              {line}
              {idx === 0 && <br />}
            </span>
          ))}
        </h1>
        <p className="editorial-hero-sub">{currentSlide.subtitle}</p>
        <div className="editorial-hero-actions">
          <Link href={currentSlide.href} className="hero-cta-primary">
            {currentSlide.cta} <ArrowRight size={16} />
          </Link>
        </div>
        <div className="carousel-dots" aria-label="Slide pagination">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.title}
              type="button"
              className={idx === heroIndex ? "dot active" : "dot"}
              onClick={() => setHeroIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="editorial-hero-media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={currentSlide.image}
          src={currentSlide.image}
          alt={currentSlide.title.replace("\n", " ")}
        />
        <button
          type="button"
          className="hero-media-arrow left"
          onClick={() =>
            setHeroIndex(
              (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
            )
          }
          aria-label="Previous slide"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          className="hero-media-arrow right"
          onClick={() =>
            setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)
          }
          aria-label="Next slide"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
