import { WindowControlls } from "../components";
import useWindowStore from "../store/window.js";
import { useLanguageStore } from "#store/language.js";
import { getTranslation } from "#constants/translations.js";
import WindowWrapper from "../hoc/WindowWrapper";

const ImageWindowContent = () => {
  const { windows } = useWindowStore();
  const language = useLanguageStore((state) => state.language);
  const data = windows.imgfile?.data;

  if (!data) return null;

  const { name, imageUrl } = data;

  return (
    <div className="flex flex-col h-full w-full font-sans" style={{ backgroundColor: "var(--window-bg)" }}>
      <div
        id="window-header"
        className="flex items-center justify-between px-3 py-2"
        style={{
          backgroundColor: "var(--window-header-bg)",
          borderBottom: "1px solid var(--border-color)",
        }}
      >
        <WindowControlls target="imgfile" />
        <span className="text-sm font-semibold truncate px-2" style={{ color: "var(--text-primary)" }}>
          {name}
        </span>
        <div className="w-14" />
      </div>

      <div
        className="flex-1 flex items-center justify-center p-4 overflow-hidden"
        style={{ backgroundColor: "var(--bg-secondary)" }}
      >
        {imageUrl ? (
          <img src={imageUrl} alt={name} className="max-w-full max-h-[65vh] object-contain rounded shadow-lg" />
        ) : (
          <p style={{ color: "var(--text-secondary)" }}>{getTranslation(language, "imageNotFound")}</p>
        )}
      </div>
    </div>
  );
};

const ImageWindow = WindowWrapper(ImageWindowContent, "imgfile");

export default ImageWindow;
