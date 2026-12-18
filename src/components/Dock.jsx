import { useRef } from "react";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useWindowStore } from "../store/window.js";
import { useLanguageStore } from "#store/language.js";
import { getTranslation } from "#constants/translations.js";
import { locations } from "#constants/index.js";

const Dock = () => {
  const { openWindow, closeWindow, windows } = useWindowStore();
  const language = useLanguageStore((state) => state.language);
  const dockApps = getTranslation(language, "dockApps");
  const dockRef = useRef(null);

  useGSAP(() => {
    const dock = dockRef.current;
    if (!dock) return;

    gsap.from(dock, {
      y: 120,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out",
      delay: 0.8,
      clearProps: "opacity,transform",
    });

    const icons = dock.querySelectorAll(".dock-icon");
    let iconData = [];

    const calculatePositions = () => {
      const { left: dockLeft } = dock.getBoundingClientRect();
      iconData = Array.from(icons).map((icon) => {
        const { left, width } = icon.getBoundingClientRect();
        return {
          element: icon,
          center: left - dockLeft + width / 2,
        };
      });
    };

    calculatePositions();

    const handleMouseMove = (e) => {
      const { left: dockLeft } = dock.getBoundingClientRect();
      const mouseX = e.clientX - dockLeft;

      iconData.forEach(({ element, center }) => {
        const distance = Math.abs(mouseX - center);
        const intensity = Math.exp(-(distance ** 2) / 2500);

        gsap.to(element, {
          scale: 1 + 0.2 * intensity,
          y: -10 * intensity,
          duration: 0.2,
          ease: "power2.out",
          overwrite: "auto",
        });
      });
    };

    const resetIcons = () => {
      icons.forEach((icon) =>
        gsap.to(icon, {
          scale: 1,
          y: 0,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        })
      );
    };

    dock.addEventListener("mousemove", handleMouseMove);
    dock.addEventListener("mouseleave", resetIcons);
    window.addEventListener("resize", calculatePositions);

    return () => {
      dock.removeEventListener("mousemove", handleMouseMove);
      dock.removeEventListener("mouseleave", resetIcons);
      window.removeEventListener("resize", calculatePositions);
    };
  }, []);

  const isAppOpen = (id) => {
    if (id === "photos") return Boolean(windows.about?.isOpen);
    return Boolean(windows[id]?.isOpen);
  };

  const toggleApp = (id, canOpen) => {
    if (!canOpen) return;

    if (id === "photos") {
      const aboutWin = windows["about"];
      if (aboutWin?.isOpen) {
        closeWindow("about");
      } else {
        openWindow("about", { ...locations.about, isSpecialView: true });
      }
      return;
    }

    if (id === "finder") {
      const finderWin = windows["finder"];
      if (finderWin?.isOpen) {
        closeWindow("finder");
      } else {
        openWindow("finder", { ...locations.work, isSpecialView: false });
      }
      return;
    }

    const win = windows[id];
    if (win?.isOpen) {
      closeWindow(id);
    } else {
      openWindow(id);
    }
  };

  const handleIconClick = (e, id, canOpen) => {
    if (!canOpen) return;

    gsap.to(e.currentTarget, {
      y: -30,
      duration: 0.22,
      yoyo: true,
      repeat: 1,
      ease: "sine.inOut",
      overwrite: "auto",
    });

    toggleApp(id, canOpen);
  };

  return (
    <section id="dock">
      <div ref={dockRef} className="dock-container">
        {dockApps.map(({ id, name, tooltip, icon, canOpen }) => {
          const active = isAppOpen(id);
          return (
            <div key={id} className="relative flex flex-col items-center">
              <button
                type="button"
                className="dock-icon origin-bottom shrink-0"
                aria-label={tooltip || name}
                data-tooltip-id="dock-tooltip"
                data-tooltip-content={tooltip || name}
                data-tooltip-delay-show={150}
                disabled={!canOpen}
                onClick={(e) => handleIconClick(e, id, canOpen)}
              >
                <img
                  src={`/images/${icon}`}
                  alt={tooltip || name}
                  loading="lazy"
                  className={`w-full h-full transition-opacity ${canOpen ? "" : "opacity-60"}`}
                />
              </button>
              <span
                aria-hidden="true"
                className={`mt-1 w-1.5 h-1.5 rounded-full transition-opacity duration-200 ${
                  active ? "bg-blue-400 opacity-100" : "opacity-0"
                }`}
              />
            </div>
          );
        })}

        <Tooltip id="dock-tooltip" place="top" className="tooltip" />
      </div>
    </section>
  );
};

export default Dock;
