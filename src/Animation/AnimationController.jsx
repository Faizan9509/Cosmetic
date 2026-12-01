
import React from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function AnimationController() {
  const location = useLocation();

  useGSAP(
    () => {
      // Reveal sections as they enter the screen
      gsap.utils.toArray(".bb-reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 45 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // Reveal elements from the left
      gsap.utils.toArray(".bb-reveal-left").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, x: -55 },
          {
            autoAlpha: 1,
            x: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
            },
          }
        );
      });

      // Reveal elements from the right
      gsap.utils.toArray(".bb-reveal-right").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, x: 55 },
          {
            autoAlpha: 1,
            x: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
            },
          }
        );
      });

      // Animate groups of cards one after another
      gsap.utils.toArray(".bb-stagger").forEach((group) => {
        gsap.fromTo(
          group.children,
          { autoAlpha: 0, y: 35 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: group,
              start: "top 85%",
            },
          }
        );
      });

      // Gentle image movement while scrolling
      gsap.utils.toArray(".bb-parallax").forEach((image) => {
        gsap.fromTo(
          image,
          { y: -20 },
          {
            y: 20,
            ease: "none",
            scrollTrigger: {
              trigger: image,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      });

      // Hero content entrance animation
      const heroItems = document.querySelectorAll(".bb-hero-item");

      if (heroItems.length) {
        gsap.fromTo(
          heroItems,
          { autoAlpha: 0, y: 35 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            stagger: 0.18,
            ease: "power3.out",
            delay: 0.2,
          }
        );
      }

      // Header entrance
      const header = document.querySelector(".bb-header");

      if (header) {
        gsap.fromTo(
          header,
          { y: -25, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8, ease: "power2.out" }
        );
      }

      ScrollTrigger.refresh();
    },
    {
      dependencies: [location.pathname],
      revertOnUpdate: true,
    }
  );

  return null;
}

export default AnimationController;
