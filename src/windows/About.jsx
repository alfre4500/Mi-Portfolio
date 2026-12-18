import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import { WindowControlls } from "#components";
import { locations } from "#constants";
import { useLanguageStore } from "#store/language.js";
import { useWindowStore } from "#store/window.js";
import { getTranslation } from "#constants/translations.js";
import { MapPin, Briefcase, Mail, GraduationCap } from "lucide-react";

const About = ({ id }) => {
  const language = useLanguageStore((state) => state.language);
  const aboutLabel = getTranslation(language, "aboutTitle");
  const aboutHeading = getTranslation(language, "aboutHeading");
  const description = getTranslation(language, "aboutDescription");
  const roleTitle = getTranslation(language, "roleTitle");

  const { windows } = useWindowStore();
  const isOpen = windows?.[id || "about"]?.isOpen;
  const contentRef = useRef(null);

  const aboutData = locations.about.children;
  const profileImage = aboutData.find((item) => item.fileType === "img")?.imageUrl || "/images/yop.jpg";

  useGSAP(() => {
    if (!isOpen || !contentRef.current) return;

    const leftCol = contentRef.current.querySelector(".about-left-col");
    const textContent = contentRef.current.querySelector(".about-text");
    const cards = contentRef.current.querySelectorAll(".about-card");

    const tl = gsap.timeline({ delay: 0.25 });

    tl.fromTo(leftCol, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.45, ease: "power2.out" })
      .fromTo(textContent, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, "-=0.25")
      .fromTo(
        cards,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.35, stagger: 0.08, ease: "back.out(1.4)" },
        "-=0.25"
      );
  }, [isOpen]);

  const stats = [
    {
      icon: MapPin,
      iconColor: "text-blue-500",
      bgColor: "bg-blue-500/15",
      label: getTranslation(language, "locationLabel"),
      value: getTranslation(language, "locationValue"),
    },
    {
      icon: Briefcase,
      iconColor: "text-emerald-500",
      bgColor: "bg-emerald-500/15",
      label: getTranslation(language, "experienceLabel"),
      value: getTranslation(language, "experienceValue"),
    },
    {
      icon: GraduationCap,
      iconColor: "text-purple-500",
      bgColor: "bg-purple-500/15",
      label: getTranslation(language, "studiesLabel"),
      value: getTranslation(language, "studiesValue"),
    },
    {
      icon: Mail,
      iconColor: "text-rose-500",
      bgColor: "bg-rose-500/15",
      label: getTranslation(language, "statusLabel"),
      value: getTranslation(language, "statusValue"),
    },
  ];

  return (
    <div className="flex flex-col h-full w-full" style={{ backgroundColor: "var(--window-bg)" }}>
      <div
        id="window-header"
        style={{
          backgroundColor: "var(--window-header-bg)",
          borderBottom: "1px solid var(--border-color)",
        }}
      >
        <WindowControlls target="about" />
        <h3 className="flex-1 text-center font-semibold text-sm tracking-wide" style={{ color: "var(--text-primary)" }}>
          {aboutLabel}
        </h3>
        <div className="w-13" />
      </div>

      <div
        ref={contentRef}
        className="flex-1 overflow-y-auto p-6 flex flex-col md:flex-row gap-8 items-center md:items-start transition-colors duration-300"
      >
        <div className="about-left-col w-full md:w-1/3 flex flex-col items-center text-center">
          <div className="relative group">
            <img
              src={profileImage}
              alt="Alfredo Agüero Ortiz"
              className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover shadow-2xl border-4 transition-transform duration-300 group-hover:scale-105"
              style={{ borderColor: "var(--border-color)" }}
            />
            <div
              className="absolute bottom-3 right-3 w-6 h-6 bg-emerald-500 border-4 rounded-full shadow-lg"
              style={{ borderColor: "var(--window-bg)" }}
              title={getTranslation(language, "availableBadge")}
            />
          </div>
          <h2 className="mt-5 text-2xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
            Alfredo Agüero
          </h2>
          <p className="text-sm font-bold text-blue-500 mt-1 uppercase tracking-wider">{roleTitle}</p>
        </div>

        <div className="w-full md:w-2/3 flex flex-col justify-center">
          <div className="about-text">
            <h3
              className="text-xl font-bold mb-4 border-b pb-2"
              style={{ color: "var(--text-primary)", borderColor: "var(--border-color)" }}
            >
              {aboutHeading}
            </h3>
            <p className="text-sm leading-relaxed mb-6 text-pretty" style={{ color: "var(--text-secondary)" }}>
              {description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 select-none">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="about-card flex items-center gap-4 p-4 rounded-xl shadow-sm border transition-all hover:-translate-y-1 hover:shadow-md cursor-default"
                style={{ backgroundColor: "var(--surface-card)", borderColor: "var(--border-color)" }}
              >
                <div className={`p-2.5 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`${stat.iconColor} w-5 h-5`} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-widest font-semibold" style={{ color: "var(--text-secondary)" }}>
                    {stat.label}
                  </p>
                  <p className="text-sm font-bold mt-0.5" style={{ color: "var(--text-primary)" }}>
                    {stat.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const AboutWindow = WindowWrapper(About, "about");

export default AboutWindow;
