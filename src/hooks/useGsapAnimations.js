import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function useGsapAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const cleanups = [];

    const context = gsap.context(() => {
      gsap.from(".js-nav", {
        opacity: 0,
        y: -24,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".js-hero-copy > *", {
        opacity: 0,
        y: 36,
        duration: 1.1,
        stagger: 0.14,
        ease: "power3.out",
        delay: 0.18,
      });


      gsap.to(".hero-video", {
        scale: 1.1,
        duration: 14,
        ease: "none",
        repeat: -1,
        yoyo: true,
      });


      gsap.utils.toArray("[data-reveal]").forEach((element) => {
        const direction = element.dataset.reveal || "up";
        const offset =
          direction === "left"
            ? { x: -56, y: 0 }
            : direction === "right"
              ? { x: 56, y: 0 }
              : direction === "scale"
                ? { scale: 0.92, y: 24 }
                : { y: 40 };

        gsap.from(element, {
          opacity: 0,
          duration: 1.05,
          ease: "power3.out",
          ...offset,
          scrollTrigger: {
            trigger: element,
            start: "top 82%",
            once: true,
          },
        });
      });

      gsap.utils.toArray(".js-gallery-item").forEach((item, index) => {
        gsap.from(item, {
          opacity: 0,
          y: 36,
          scale: 0.97,
          duration: 0.95,
          delay: index * 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 86%",
            once: true,
          },
        });
      });

      gsap.utils.toArray(".js-brew-card").forEach((card) => {
        const media = card.querySelector(".js-card-media");
        if (!media) {
          return;
        }

        const handleMouseMove = (event) => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;

          gsap.to(media, {
            x: x * 14,
            y: y * 14,
            duration: 0.5,
            ease: "power2.out",
          });
        };

        const handleMouseLeave = () => {
          gsap.to(media, {
            x: 0,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
          });
        };

        card.addEventListener("mousemove", handleMouseMove);
        card.addEventListener("mouseleave", handleMouseLeave);
        cleanups.push(() => {
          card.removeEventListener("mousemove", handleMouseMove);
          card.removeEventListener("mouseleave", handleMouseLeave);
        });
      });

      gsap.to(".js-pin", {
        scale: 1.08,
        boxShadow: "0 0 0 18px rgba(179, 138, 100, 0)",
        duration: 1.8,
        repeat: -1,
        ease: "sine.inOut",
      });

      const cursor = document.querySelector(".cursor-ring");
      if (!cursor || window.matchMedia("(pointer: coarse)").matches) {
        return;
      }

      const move = (event) => {
        gsap.to(cursor, {
          opacity: 1,
          x: event.clientX,
          y: event.clientY,
          duration: 0.18,
          ease: "power3.out",
        });
      };

      const targets = document.querySelectorAll("a, button, .js-brew-card");
      const grow = () =>
        gsap.to(cursor, {
          scale: 1.8,
          borderColor: "rgba(179, 138, 100, 0.85)",
          duration: 0.24,
        });
      const shrink = () =>
        gsap.to(cursor, {
          scale: 1,
          borderColor: "rgba(232, 221, 208, 0.45)",
          duration: 0.24,
        });

      window.addEventListener("mousemove", move);
      targets.forEach((node) => {
        node.addEventListener("mouseenter", grow);
        node.addEventListener("mouseleave", shrink);
      });
      cleanups.push(() => {
        window.removeEventListener("mousemove", move);
        targets.forEach((node) => {
          node.removeEventListener("mouseenter", grow);
          node.removeEventListener("mouseleave", shrink);
        });
      });
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      context.revert();
    };
  }, []);
}

export default useGsapAnimations;
