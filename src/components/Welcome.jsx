import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLanguageStore } from "#store/language.js";
import { getTranslation } from "#constants/translations.js";

const FONT_WEIGHTS = {
  subtitle: { min: 100, max: 400, default: 100 },
  title: { min: 400, max: 900, default: 400 },
};

const renderText = (text, className, baseWeight = 400) => {
  return (
    <span aria-label={text} role="text">
      {[...text].map((char, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`${className} inline-block`}
          style={{ fontVariationSettings: `'wght' ${baseWeight}` }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
};

const setupTextHover = (container, type) => {
  if (!container) return () => {};

  const letters = Array.from(container.querySelectorAll("span[aria-hidden='true']"));
  const { min, max } = FONT_WEIGHTS[type];

  let centers = [];

  const calculatePositions = () => {
    centers = letters.map((letter) => {
      const r = letter.getBoundingClientRect();
      return r.left + r.width / 2;
    });
  };

  calculatePositions();

  const animateLetters = (element, weight) => {
    gsap.to(element, {
      duration: 0.22,
      ease: "power2.out",
      fontVariationSettings: `'wght' ${weight}`,
      overwrite: "auto",
    });
  };

  const getHoveredLetterIndex = (clientX, clientY) => {
    const el = document.elementFromPoint(clientX, clientY);
    if (!el) return -1;
    let node = el;
    while (node && node !== container) {
      if (node.nodeType === 1 && node.getAttribute && node.getAttribute("aria-hidden") === "true") {
        return letters.indexOf(node);
      }
      node = node.parentNode;
    }
    let nearest = -1;
    let bestDist = Infinity;
    centers.forEach((c, i) => {
      const d = Math.abs(c - clientX);
      if (d < bestDist) {
        bestDist = d;
        nearest = i;
      }
    });
    return nearest;
  };

  const handleMouseMove = (e) => {
    const hoveredIndex = getHoveredLetterIndex(e.clientX, e.clientY);
    if (hoveredIndex === -1) return;

    const sigma = 2;
    letters.forEach((el, i) => {
      const idxDist = Math.abs(i - hoveredIndex);
      const intensity = Math.exp(-(idxDist ** 2) / (2 * sigma * sigma));
      const newWeight = min + (max - min) * intensity;
      animateLetters(el, newWeight);
    });
  };

  const handleMouseLeave = () => {
    letters.forEach((el) => animateLetters(el, FONT_WEIGHTS[type].default));
  };

  window.addEventListener("resize", calculatePositions);
  container.addEventListener("mousemove", handleMouseMove);
  container.addEventListener("mouseleave", handleMouseLeave);

  return () => {
    window.removeEventListener("resize", calculatePositions);
    container.removeEventListener("mousemove", handleMouseMove);
    container.removeEventListener("mouseleave", handleMouseLeave);
  };
};

const Welcome = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const hasAnimatedEntrance = useRef(false);

  const language = useLanguageStore((state) => state.language);
  const welcomeSubtitle = getTranslation(language, "welcomeSubtitle");
  const welcomeTitle = getTranslation(language, "welcomeTitle");

  useGSAP(() => {
    if (!hasAnimatedEntrance.current) {
      hasAnimatedEntrance.current = true;
      gsap.from([subtitleRef.current, titleRef.current], {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.3,
        ease: "power3.out",
        delay: 0.2,
      });
    }

    if (window.innerWidth <= 768) return;

    const cleanupTitle = setupTextHover(titleRef.current, "title");
    const cleanupSubtitle = setupTextHover(subtitleRef.current, "subtitle");

    return () => {
      cleanupTitle();
      cleanupSubtitle();
    };
  }, [language]);

  return (
    <section id="welcome" className="flex flex-col items-center justify-center h-screen">
      <p ref={subtitleRef} className="cursor-default text-3xl md:text-4xl font-georama">
        {renderText(welcomeSubtitle, "", 100)}
      </p>

      <h1 ref={titleRef} className="mt-7 cursor-default text-6xl md:text-8xl lg:text-9xl italic font-georama">
        {renderText(welcomeTitle, "", 400)}
      </h1>
    </section>
  );
};

export default Welcome;
