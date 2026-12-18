import { useState } from "react";
import { WindowControlls } from "#components";
import { certificates } from "#constants";
import { getTranslation } from "#constants/translations.js";
import { useLanguageStore } from "#store/language.js";
import useWindowStore from "#store/window.js";
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import { ShieldHalf, Search, MoveRight, X, ZoomIn } from "lucide-react";

const Safari = () => {
  const language = useLanguageStore((state) => state.language);
  const { openWindow } = useWindowStore();
  const [query, setQuery] = useState("");

  const filteredCertificates = certificates.filter((cert) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    const title = (language === "en" && cert.titleEn ? cert.titleEn : cert.title).toLowerCase();
    const desc = (language === "en" && cert.descriptionEn ? cert.descriptionEn : cert.description).toLowerCase();
    return title.includes(q) || cert.issuer.toLowerCase().includes(q) || desc.includes(q);
  });

  return (
    <div className="flex flex-col h-full w-full" style={{ backgroundColor: "var(--window-bg)" }}>
      <div
        id="window-header"
        style={{
          backgroundColor: "var(--window-header-bg)",
          borderBottom: "1px solid var(--border-color)",
        }}
      >
        <WindowControlls target="safari" />
        <div className="flex-1 flex-center gap-3 mx-6">
          <ShieldHalf className="w-4 h-4 shrink-0" style={{ color: "var(--text-secondary)" }} />
          <div className="search">
            <Search className="w-4 h-4 shrink-0" style={{ color: "var(--text-secondary)" }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={getTranslation(language, "safariSearchPlaceholder")}
              aria-label={getTranslation(language, "safariSearchPlaceholder")}
              className="flex-1 text-sm focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="opacity-60 hover:opacity-100 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
        <div className="w-12" />
      </div>

      <div className="blog flex-1 overflow-y-auto w-full">
        <h2 className="flex flex-center">{getTranslation(language, "certificatesTitle")}</h2>
        <p className="text-center text-sm mb-8" style={{ color: "var(--text-secondary)" }}>
          {getTranslation(language, "certificatesSubtitle")}
        </p>

        {filteredCertificates.length === 0 ? (
          <p className="text-center text-sm py-10" style={{ color: "var(--text-secondary)" }}>
            {getTranslation(language, "noResults")}
          </p>
        ) : (
          <div
            className={
              filteredCertificates.length === 1
                ? "max-w-md mx-auto"
                : "certificates-grid"
            }
          >
            {filteredCertificates.map((cert) => {
              const title = language === "en" && cert.titleEn ? cert.titleEn : cert.title;
              const date = language === "en" && cert.dateEn ? cert.dateEn : cert.date;
              const description = language === "en" && cert.descriptionEn ? cert.descriptionEn : cert.description;

              return (
                <article key={cert.id} className="certificate-card group">
                  <button
                    type="button"
                    onClick={() => openWindow("imgfile", { name: title, imageUrl: cert.image })}
                    className="relative w-full overflow-hidden rounded-lg mb-3 bg-white border border-black/10 cursor-zoom-in block"
                    title={language === "es" ? "Ampliar certificado" : "Zoom certificate"}
                  >
                    <img
                      src={cert.image}
                      alt={title}
                      loading="lazy"
                      className="certificate-thumb mb-0! transition-transform duration-300 group-hover:scale-[1.03]"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = "/images/blog3.png";
                      }}
                    />
                    <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-black/70 text-white text-[10px] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn size={12} />
                      {language === "es" ? "Ampliar" : "Zoom"}
                    </span>
                  </button>
                  <div className="certificate-meta">
                    <h3>{title}</h3>
                    <p className="issuer">{cert.issuer}</p>
                    <p className="date">{date}</p>
                    <p className="description">{description}</p>
                    <a href={cert.link} target="_blank" rel="noopener noreferrer" className="certificate-link">
                      {getTranslation(language, "viewCertificate")} <MoveRight size={15} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

const SafariWindow = WindowWrapper(Safari, "safari");

export default SafariWindow;
