"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { demoLanguages } from "@/lib/content";

const CYCLE_MS = 2600;

// Hero preview: one product page cycling through languages. Autoplay stops
// for reduced motion, when the preview is off screen or the tab is hidden,
// and for good once the visitor picks a language.
export function LanguageDemo() {
  const [current, setCurrent] = useState(0);
  const [userPicked, setUserPicked] = useState(false);
  const figureRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const figure = figureRef.current;
    if (userPicked || !figure) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: number | undefined;
    let inView = true;

    const stop = () => {
      window.clearInterval(timer);
      timer = undefined;
    };
    const play = () => {
      if (timer !== undefined || !inView || document.hidden) return;
      timer = window.setInterval(() => {
        setCurrent((index) => (index + 1) % demoLanguages.length);
      }, CYCLE_MS);
    };
    const onVisibility = () => (document.hidden ? stop() : play());

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) play();
      else stop();
    });
    observer.observe(figure);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [userPicked]);

  const pick = (index: number) => {
    setUserPicked(true);
    setCurrent(index);
  };

  return (
    <div className="hero-visual">
      <figure className="demo" ref={figureRef} aria-label="Example product page translated by Versalo">
        <div className="demo-bar">
          <span className="demo-store">
            <Icon name="storefront" />
            Holm &amp; Ash
          </span>
          <span className="demo-lang">
            <Icon name="translate" />
            <span>{demoLanguages[current].name}</span>
          </span>
        </div>

        <div className="demo-media" aria-hidden="true">
          <span className="stem" />
          <span className="bloom" />
          <span className="vase" />
          <span className="vase-shadow" />
        </div>

        {/* Every translation sits in the same grid cell, so switching never shifts the layout. */}
        <div className="demo-stack">
          {demoLanguages.map((item, index) => (
            <div key={item.lang} className={index === current ? "demo-copy is-active" : "demo-copy"} lang={item.lang}>
              <p className="demo-title">{item.title}</p>
              <p className="demo-price">{item.price}</p>
              <p className="demo-desc">{item.description}</p>
              <span className="demo-cta">{item.cta}</span>
            </div>
          ))}
        </div>
      </figure>

      <div className="demo-switch" role="group" aria-label="Preview the product page in another language">
        {demoLanguages.map((item, index) => (
          <button key={item.lang} type="button" aria-pressed={index === current} onClick={() => pick(index)}>
            {item.code}
          </button>
        ))}
      </div>
    </div>
  );
}
