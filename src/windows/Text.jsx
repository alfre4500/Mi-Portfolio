import { WindowControlls } from "#components";
import useWindowStore from "#store/window.js";
import { useLanguageStore } from "#store/language.js";
import WindowWrapper from "#hoc/WindowWrapper";

const Text = () => {
  const { windows } = useWindowStore();
  const language = useLanguageStore((state) => state.language);
  const data = windows.txtfile?.data;

  if (!data) return null;

  const name = language === "en" && data.nameEn ? data.nameEn : data.name;
  const subtitle = language === "en" && data.subtitleEn ? data.subtitleEn : data.subtitle;
  const description = language === "en" && data.descriptionEn ? data.descriptionEn : data.description;
  const { image } = data;

  return (
    <div className="flex flex-col h-full w-full" style={{ backgroundColor: "var(--window-bg)" }}>
      <div
        id="window-header"
        style={{
          backgroundColor: "var(--window-header-bg)",
          borderBottom: "1px solid var(--border-color)",
        }}
      >
        <WindowControlls target="txtfile" />
        <h2 style={{ color: "var(--text-primary)" }}>{name}</h2>
        <div className="w-10" />
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-6" style={{ backgroundColor: "var(--window-bg)" }}>
        {image ? (
          <div className="w-full">
            <img src={image} alt={name} className="w-full h-auto rounded-lg" />
          </div>
        ) : null}
        {subtitle ? (
          <h3 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
            {subtitle}
          </h3>
        ) : null}
        {Array.isArray(description) && description.length > 0 ? (
          <div className="space-y-3 leading-relaxed text-base" style={{ color: "var(--text-secondary)" }}>
            {description.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};

const TextWindow = WindowWrapper(Text, "txtfile");
export default TextWindow;
