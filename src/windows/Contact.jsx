import { useState } from "react";
import { socials } from "#constants";
import { getTranslation } from "#constants/translations.js";
import { useLanguageStore } from "#store/language.js";
import WindowWrapper from "#hoc/WindowWrapper";
import { WindowControlls } from "#components";
import { Mail, Copy, Check, ExternalLink } from "lucide-react";

const Contact = () => {
  const language = useLanguageStore((state) => state.language);
  const [copied, setCopied] = useState(false);
  const email = "alfreagor@gmail.com";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="w-full h-full backdrop-blur-md flex flex-col font-sans overflow-hidden"
      style={{ backgroundColor: "var(--window-bg)", color: "var(--text-primary)" }}
    >
      <div
        id="window-header"
        className="flex items-center justify-between gap-4 px-4 py-3 draggable-area"
        style={{
          backgroundColor: "var(--window-header-bg)",
          borderBottom: "1px solid var(--border-color)",
        }}
      >
        <WindowControlls target="contact" />
        <h2 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
          {getTranslation(language, "contactWindowTitle")}
        </h2>
        <div className="w-12" />
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-7 custom-scrollbar">
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="relative group">
            <div className="absolute -inset-1 bg-linear-to-r from-blue-600 to-cyan-400 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-700" />
            <img
              src="/images/alfre2.jpg"
              className="relative w-24 h-24 rounded-full border-4 shadow-xl object-cover"
              style={{ borderColor: "var(--window-bg)" }}
              alt="Alfredo Agüero Ortiz"
            />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight" style={{ color: "var(--text-primary)" }}>
              Alfredo Agüero Ortiz
            </h1>
            <p className="text-blue-500 font-medium text-sm">{getTranslation(language, "roleTitle")}</p>
            <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>
              {email}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <a
            href={`mailto:${email}`}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl transition-all shadow-md"
          >
            <Mail size={18} />
            <span className="text-sm font-bold">{getTranslation(language, "writeBtn")}</span>
          </a>
          <button
            type="button"
            onClick={copyToClipboard}
            className="flex items-center justify-center gap-2 border py-3 rounded-xl transition-all shadow-sm cursor-pointer hover:border-blue-500/50"
            style={{
              backgroundColor: "var(--surface-card)",
              borderColor: "var(--border-color)",
              color: "var(--text-primary)",
            }}
          >
            {copied ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
            <span className="text-sm font-bold">
              {copied ? getTranslation(language, "copiedBtn") : getTranslation(language, "copyBtn")}
            </span>
          </button>
        </div>

        <div className="space-y-3">
          <p
            className="text-[10px] uppercase tracking-[0.2em] font-black px-1"
            style={{ color: "var(--text-secondary)" }}
          >
            {getTranslation(language, "connectWithMe")}
          </p>
          <div className="grid grid-cols-2 gap-3">
            {socials.map(({ id, bg, link, icon, text }) => (
              <a
                key={id}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3 rounded-2xl border transition-all duration-300 shadow-sm hover:shadow-md hover:border-blue-500/40"
                style={{
                  backgroundColor: "var(--surface-card)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    style={{ backgroundColor: bg }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner transition-transform group-hover:rotate-6"
                  >
                    <img src={icon} className="w-5 h-5 brightness-0 invert" alt="" />
                  </div>
                  <span className="font-bold text-sm" style={{ color: "var(--text-primary)" }}>
                    {text}
                  </span>
                </div>
                <ExternalLink
                  size={14}
                  className="transition-colors group-hover:text-blue-500"
                  style={{ color: "var(--text-secondary)" }}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactWindow = WindowWrapper(Contact, "contact");
export default ContactWindow;
