import { useEffect, useRef, useState } from "react";

/** Theo dõi kích thước phần tử (dùng cho sơ đồ SVG tính theo pixel). */
export function useElementSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return [ref, size] as const;
}

/** true khi media query khớp (chỉ có giá trị sau khi mount). */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    const id = requestAnimationFrame(update);
    mql.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(id);
      mql.removeEventListener("change", update);
    };
  }, [query]);

  return matches;
}

/** Cuộn tới form tư vấn và focus ô email. */
export function scrollToContact(anchor = "contact") {
  const section = document.getElementById(anchor);
  if (!section) return false;
  section.scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => {
    document.getElementById("contact-email")?.focus({ preventScroll: true });
  }, 600);
  return true;
}
