"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Returns a ref and a boolean that flips to true once the element
 * enters the viewport. `rootMargin` lets callers delay the trigger
 * until the element reaches a specific band of the viewport
 * (e.g. "-0% 0% -20% 0%" fires only in the bottom 20%).
 */
export function useInView<T extends HTMLElement>(rootMargin = "0px 0px -10% 0px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, inView };
}
