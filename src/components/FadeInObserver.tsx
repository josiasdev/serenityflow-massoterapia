"use client";

import { useEffect } from "react";

export default function FadeInObserver() {
  useEffect(() => {
    const faders = document.querySelectorAll(".fade-in-scroll");
    if (faders.length === 0) return;

    let remaining = faders.length;

    const appearOptions: IntersectionObserverInit = {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px",
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
          remaining -= 1;
          if (remaining <= 0) {
            observer.disconnect();
          }
        }
      });
    }, appearOptions);

    faders.forEach((fader) => {
      appearOnScroll.observe(fader);
    });

    return () => {
      appearOnScroll.disconnect();
    };
  }, []);

  return null;
}
