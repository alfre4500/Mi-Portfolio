import { useEffect, useRef, useState } from "react";
import { useLanguageStore } from "#store/language.js";
import { getTranslation } from "#constants/translations.js";
import { locations, certificates, techStack, socials } from "#constants";
import {
  ExternalLink,
  Github,
  Linkedin,
  Code,
  MapPin,
  Briefcase,
  Mail,
  GraduationCap,
  Globe,
  Download,
  Copy,
  Check,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MobileView = () => {
  const language = useLanguageStore((state) => state.language);
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);
  const containerRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const email = "alfreagor@gmail.com";
  const aboutData = locations.about.children;
  const profileImage = aboutData.find((item) => item.fileType === "img")?.imageUrl || "/images/yop.jpg";

  const description = getTranslation(language, "aboutDescription");
  const aboutTitle = getTranslation(language, "aboutTitle");
  const skillsTitle = getTranslation(language, "skillsTitle");
  const projectsTitle = getTranslation(language, "projectsTitle");
  const certificatesTitle = getTranslation(language, "certificatesTitle");
  const contactTitle = getTranslation(language, "contactTitle");
  const locationLabel = getTranslation(language, "locationLabel");
  const experienceLabel = getTranslation(language, "experienceLabel");
  const studiesLabel = getTranslation(language, "studiesLabel");
  const statusLabel = getTranslation(language, "statusLabel");
  const statusValue = getTranslation(language, "statusValue");
  const roleTitle = getTranslation(language, "roleTitle");
  const experienceValue = getTranslation(language, "experienceShort");
  const studiesValue = getTranslation(language, "studiesShort");
  const resumeUrl = getTranslation(language, "resumeUrl");

  const projects = locations.work.children || [];
  const statColorClasses = {
    blue: "bg-blue-500/20 text-blue-400",
    green: "bg-green-500/20 text-green-400",
    purple: "bg-purple-500/20 text-purple-400",
    red: "bg-red-500/20 text-red-400",
  };

  const scrollToTop = () => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const scrollToSection = (sectionId) => {
    const el = containerRef.current?.querySelector(`#${sectionId}`);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".mobile-header", {
        y: -50,
        opacity: 0,
        duration: 0.8,
        ease: "power4.out",
      });

      gsap.from(".hero-content", {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.3,
      });

      const revealSections = gsap.utils.toArray(".reveal-section");
      revealSections.forEach((section) => {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            scroller: containerRef.current,
            start: "top 90%",
            toggleActions: "play none none none",
          },
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-dvh overflow-y-auto overflow-x-hidden scroll-smooth text-white bg-transparent"
    >
      {/* Fondo fijo con poster liviano */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/images/FONDO.mp4"
          poster="/images/wallpaper.jpg"
          preload="metadata"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      </div>

      {/* Header Fijo */}
      <div className="mobile-header fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-xl border-b border-white/10 shadow-lg">
        <div className="flex items-center justify-between px-4 py-3 gap-3">
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-3 text-sm text-white cursor-pointer active:bg-white/10 rounded-full px-3 py-2 transition-colors"
          >
            <img
              src="/images/logo.svg"
              alt="logo"
              className="h-5 w-5 object-contain invert brightness-200"
            />
            <span className="font-semibold">Alfredo Portfolio</span>
          </button>
          <div className="flex items-center gap-2">
            <a
              href={resumeUrl}
              download
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/90 text-white text-xs font-semibold active:scale-95 transition-transform"
              title={getTranslation(language, "downloadResume")}
            >
              <Download size={13} />
              <span>CV</span>
            </a>
            <button
              type="button"
              onClick={toggleLanguage}
              className="language-btn px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors cursor-pointer"
              title={language === "es" ? "Change to English" : "Cambiar a Español"}
            >
              {language === "es" ? "EN" : "ES"}
            </button>
          </div>
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="relative z-10 pb-24 pt-24 px-4 max-w-4xl mx-auto flex flex-col gap-20">
        {/* SECCIÓN SOBRE MÍ */}
        <section id="mobile-about" className="hero-content scroll-mt-32">
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-6">
              <img
                src={profileImage}
                alt="Alfredo Agüero Ortiz"
                className="w-40 h-40 rounded-full object-cover shadow-2xl border-4 border-white/20"
              />
              <div
                className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 border-4 border-black/80 rounded-full shadow-lg"
                title={getTranslation(language, "availableBadge")}
              />
            </div>

            <p className="text-sm uppercase tracking-[0.35em] text-blue-300 mb-2">{aboutTitle}</p>
            <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Alfredo Agüero</h1>
            <h2 className="text-sm font-bold text-blue-400 uppercase tracking-wider mb-6">{roleTitle}</h2>

            {/* CTAs directos en móvil */}
            <div className="flex items-center justify-center gap-3 w-full mb-7">
              <a
                href={resumeUrl}
                download
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold shadow-lg shadow-blue-600/30 active:scale-95 transition-all"
              >
                <Download size={16} />
                <span>{getTranslation(language, "downloadResume")}</span>
              </a>
              <button
                type="button"
                onClick={() => scrollToSection("mobile-contact")}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-sm font-bold border border-white/15 active:scale-95 transition-all cursor-pointer"
              >
                <Mail size={16} />
                <span>{contactTitle}</span>
              </button>
            </div>

            <div className="w-full rounded-3xl bg-black/40 border border-white/10 p-6 shadow-2xl backdrop-blur-xl mb-8">
              <p className="text-white/90 leading-relaxed text-pretty">{description}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 w-full">
              {[
                { icon: MapPin, label: locationLabel, val: getTranslation(language, "locationShort"), color: "blue" },
                { icon: Briefcase, label: experienceLabel, val: experienceValue, color: "green" },
                { icon: GraduationCap, label: studiesLabel, val: studiesValue, color: "purple" },
                { icon: Mail, label: statusLabel, val: statusValue, color: "red" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-xl shadow-lg"
                >
                  <div className={`p-2.5 rounded-xl ${statColorClasses[item.color]}`}>
                    <item.icon className={`${statColorClasses[item.color].split(" ").pop()} w-6 h-6`} />
                  </div>
                  <p className="text-[10px] uppercase tracking-widest text-white/50">{item.label}</p>
                  <p className="text-sm font-bold mt-0.5 text-white">{item.val}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECCIÓN HABILIDADES */}
        <section id="mobile-skills" className="reveal-section scroll-mt-32">
          <h2 className="text-2xl font-bold text-center mb-8 text-white">{skillsTitle}</h2>
          <div className="grid grid-cols-1 gap-4">
            {techStack.map((group) => (
              <div
                key={group.category}
                className="rounded-3xl bg-black/40 border border-white/10 p-5 shadow-xl backdrop-blur-xl"
              >
                <div className="flex items-center gap-3 mb-3 border-b border-white/5 pb-2">
                  <Code className="text-blue-400" size={18} />
                  <h3 className="text-base font-semibold text-white">
                    {language === "en" && group.categoryEn ? group.categoryEn : group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 bg-white/10 text-white/85 rounded-md text-xs border border-white/5"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECCIÓN PROYECTOS */}
        <section id="mobile-projects" className="reveal-section scroll-mt-32">
          <h2 className="text-2xl font-bold text-center mb-8 text-white">{projectsTitle}</h2>
          <div className="grid grid-cols-1 gap-8">
            {projects.map((project) => {
              const projDesc =
                (language === "en" ? project.summaryEn : project.summary) ||
                getTranslation(language, "noDescription");
              const techTopics = project.tech || [];

              return (
                <div
                  key={project.id}
                  className="rounded-3xl bg-black/40 border border-white/10 p-6 shadow-xl backdrop-blur-xl"
                >
                  <h3 className="text-xl font-bold mb-3 text-white">{project.name}</h3>
                  <p className="text-white/75 text-sm leading-relaxed mb-4">{projDesc}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {techTopics.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-blue-500/10 text-blue-300 rounded text-[10px] font-bold uppercase tracking-wider border border-blue-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-35 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-bold transition-all active:scale-95 bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                      >
                        <Globe size={16} />
                        {getTranslation(language, "liveDemo")}
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-35 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-bold transition-all active:scale-95 bg-white/10 text-white border border-white/10"
                      >
                        <Github size={16} />
                        {getTranslation(language, "repository")}
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECCIÓN CERTIFICADOS */}
        <section id="mobile-certificates" className="reveal-section scroll-mt-32">
          <h2 className="text-2xl font-bold text-center mb-8 text-white">{certificatesTitle}</h2>
          <div className="grid grid-cols-1 gap-6">
            {certificates.map((cert) => {
              const title = language === "en" && cert.titleEn ? cert.titleEn : cert.title;
              const date = language === "en" && cert.dateEn ? cert.dateEn : cert.date;
              const desc = language === "en" && cert.descriptionEn ? cert.descriptionEn : cert.description;

              return (
                <article
                  key={cert.id}
                  className="rounded-3xl overflow-hidden bg-black/40 border border-white/10 shadow-xl backdrop-blur-xl flex flex-col"
                >
                  <div className="w-full bg-white p-2">
                    <img
                      src={cert.image}
                      alt={title}
                      loading="lazy"
                      className="w-full h-48 object-contain"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold mb-1 text-white leading-tight">{title}</h3>
                    <p className="text-blue-400 text-xs font-semibold mb-2 tracking-wide">
                      {cert.issuer} • {date}
                    </p>
                    <p className="text-white/75 text-xs leading-relaxed mb-4">{desc}</p>
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-blue-300 font-medium active:scale-95"
                    >
                      {getTranslation(language, "viewCredential")} <ExternalLink size={14} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECCIÓN CONTACTO */}
        <section id="mobile-contact" className="reveal-section scroll-mt-32">
          <h2 className="text-2xl font-bold text-center mb-8 text-white">{contactTitle}</h2>
          <div className="rounded-3xl bg-black/40 border border-white/10 p-8 shadow-xl backdrop-blur-xl text-center">
            <p className="text-white/80 mb-6 leading-relaxed">{getTranslation(language, "contactPrompt")}</p>

            {/* Email directo + copiar */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <a
                href={`mailto:${email}`}
                className="flex items-center justify-center gap-2 px-4 py-3.5 bg-blue-600 rounded-2xl text-white text-sm font-semibold active:scale-95 transition-transform shadow-lg shadow-blue-600/20"
              >
                <Mail size={18} />
                <span>{getTranslation(language, "writeBtn")}</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="flex items-center justify-center gap-2 px-4 py-3.5 bg-white/10 rounded-2xl border border-white/15 text-white text-sm font-semibold active:scale-95 transition-transform cursor-pointer"
              >
                {copied ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} />}
                <span>{copied ? getTranslation(language, "copiedBtn") : getTranslation(language, "copyBtn")}</span>
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {socials.map((social) => (
                <a
                  key={social.id}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 px-4 py-3.5 bg-white/5 rounded-2xl border border-white/10 text-white font-medium active:scale-95"
                >
                  {social.text.toLowerCase() === "github" ? <Github size={20} /> : <Linkedin size={20} />}
                  {social.text}
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MobileView;
