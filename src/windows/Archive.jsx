import { WindowControlls } from "#components";
import WindowWrapper from "#hoc/WindowWrapper";
import useWindowStore from "#store/window.js";
import { useLanguageStore } from "#store/language.js";
import { locations } from "#constants/index.js";
import { ArrowRight } from "lucide-react";

const Archive = () => {
  const language = useLanguageStore((state) => state.language);
  const { openWindow } = useWindowStore();

  const items = [
    {
      id: "doc-cv",
      title: language === "es" ? "Currículum" : "Resume",
      description:
        language === "es"
          ? "Descarga mi CV en PDF, listo para compartir con reclutadores."
          : "Download my resume in PDF, ready to share with recruiters.",
      icon: "/images/pdf.png",
      onClick: () => openWindow("resume"),
    },
    {
      id: "doc-certificates",
      title: language === "es" ? "Certificados" : "Certificates",
      description:
        language === "es"
          ? "Accede a mis certificaciones y cursos completados en línea."
          : "Access my certifications and completed online courses.",
      icon: "/images/safari.png",
      onClick: () => openWindow("safari"),
    },
    {
      id: "doc-projects",
      title: language === "es" ? "Proyectos" : "Projects",
      description:
        language === "es"
          ? "Ve una selección de mis trabajos destacados y demos interactivas."
          : "See a selection of my featured projects and interactive demos.",
      icon: "/images/folder.png",
      onClick: () => openWindow("finder", { ...locations.work, isSpecialView: false }),
    },
    {
      id: "doc-contact",
      title: language === "es" ? "Contacto" : "Contact",
      description:
        language === "es"
          ? "Abre mi tarjeta de contacto para escribirme o conectar en redes."
          : "Open my contact card to email me or connect on social links.",
      icon: "/images/contact.png",
      onClick: () => openWindow("contact"),
    },
  ];

  return (
    <div className="flex flex-col h-full w-full" style={{ backgroundColor: "var(--window-bg)" }}>
      <div
        id="window-header"
        className="flex items-center justify-between px-4 py-3 draggable-area"
        style={{
          backgroundColor: "var(--window-header-bg)",
          borderBottom: "1px solid var(--border-color)",
        }}
      >
        <WindowControlls target="trash" />
        <h3 className="flex-1 text-center text-sm font-medium" style={{ color: "var(--text-primary)" }}>
          {language === "es" ? "Mis Documentos" : "My Documents"}
        </h3>
        <div className="w-10" />
      </div>

      <div className="flex-1 overflow-y-auto p-6 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={item.onClick}
            className="group flex flex-col justify-between rounded-2xl border p-5 text-left shadow-sm transition hover:border-blue-500/50 hover:shadow-md cursor-pointer"
            style={{
              backgroundColor: "var(--surface-card)",
              borderColor: "var(--border-color)",
            }}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <img
                  src={item.icon}
                  alt={item.title}
                  className="h-10 w-10 rounded-xl p-2 object-contain"
                  style={{ backgroundColor: "var(--bg-secondary)" }}
                />
                <div>
                  <p className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs" style={{ color: "var(--text-secondary)" }}>
                    {item.description}
                  </p>
                </div>
              </div>
              <ArrowRight
                className="h-5 w-5 shrink-0 transition group-hover:text-blue-500"
                style={{ color: "var(--text-secondary)" }}
              />
            </div>
            <span className="text-xs uppercase tracking-[0.18em] text-blue-500 font-semibold">
              {language === "es" ? "Abrir" : "Open"}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

const ArchiveWindow = WindowWrapper(Archive, "trash");

export default ArchiveWindow;
