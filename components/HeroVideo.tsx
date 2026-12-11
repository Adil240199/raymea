"use client";
import { useReducedMotion } from "framer-motion";

/**
 * Hero loop video (compressed H.264, 640x1280, 10s, no audio).
 * Reduced motion: render the poster image instead of autoplaying video.
 */
export default function HeroVideo() {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <img
        src="/aray_brochure/hero-arch.webp"
        alt="Elegant arch illustration in blush pink with gold botanical line art and a paper airplane"
        width={577}
        height={1264}
        className="h-full w-full object-cover"
      />
    );
  }
  return (
    <video
      className="h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster="/aray_brochure/hero-arch.webp"
      aria-label="Animated blush-pink arch: a paper airplane glides across, petals drift and light shimmers"
    >
      <source src="/aray_brochure/hero-loop.mp4" type="video/mp4" />
      <img
        src="/aray_brochure/hero-arch.webp"
        alt="Elegant arch illustration in blush pink with gold botanical line art and a paper airplane"
        width={577}
        height={1264}
        className="h-full w-full object-cover"
      />
    </video>
  );
}
