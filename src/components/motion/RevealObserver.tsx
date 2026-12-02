"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal], [data-reveal-stagger]";

/**
 * One observer for the whole site: any element with `data-reveal` or
 * `data-reveal-stagger` fades in as it enters the viewport. Server
 * components only need the attribute; no client wrapper per element.
 * New elements added by client-side navigation are picked up automatically.
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    (window as unknown as { __mvReveal?: boolean }).__mvReveal = true;

    if (!("IntersectionObserver" in window)) {
      root.classList.remove("reveal-ready");
      return;
    }
    root.classList.add("reveal-ready");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const observeAll = (scope: ParentNode) => {
      scope.querySelectorAll(SELECTOR).forEach((el) => {
        if (!el.classList.contains("is-visible")) io.observe(el);
      });
    };
    observeAll(document);

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches(SELECTOR)) io.observe(node);
          observeAll(node);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}

/**
 * Inline, render-blocking snippet for <head>: hides reveal targets before first
 * paint (no flash), and un-hides everything if the observer has not started
 * within 2.5 s, so content can never stay invisible.
 */
export const revealBootScript = `(function(){try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;var d=document.documentElement;d.classList.add('reveal-ready');setTimeout(function(){if(!window.__mvReveal)d.classList.remove('reveal-ready')},2500)}catch(e){}})();`;
