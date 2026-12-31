import { useLayoutEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function useMotion(home, locale) {
  useLayoutEffect(() => {
    if (!home) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ anchors: true, duration: 1.05 });
      const frame = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(frame);
      lenis.on("scroll", ScrollTrigger.update);
      const resize = new ResizeObserver(() => ScrollTrigger.refresh());
      resize.observe(document.querySelector("main"));
      gsap.from(".pulse", {
        strokeDashoffset: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "#about",
          start: "top 90%",
          end: "center 48%",
          scrub: 0.4,
        },
      });
      gsap.to(".hero img", {
        yPercent: 12,
        scale: 1.07,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".intro", {
        y: -42,
        opacity: 0.25,
        scrollTrigger: {
          trigger: ".hero",
          start: "30% top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.from(".tile img", {
        y: 22,
        rotation: -5,
        stagger: 0.09,
        scrollTrigger: {
          trigger: ".cats",
          start: "top bottom",
          end: "center 72%",
          scrub: 0.6,
        },
      });
      gsap.utils.toArray(".blockPad").forEach((section) =>
        gsap.from(section.children, {
          y: 28,
          duration: 0.7,
          stagger: 0.075,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 95%", once: true },
        }),
      );
      return () => {
        resize.disconnect();
        gsap.ticker.remove(frame);
        lenis.destroy();
      };
    });
    return () => media.revert();
  }, [home, locale]);
}
