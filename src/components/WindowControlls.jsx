import useWindowStore from "#store/window";
import { useLanguageStore } from "#store/language.js";
import { getTranslation } from "#constants/translations.js";

export const WindowControlls = ({ target }) => {
  const { closeWindow, minimizeWindow, toggleMaximizeWindow } = useWindowStore();
  const language = useLanguageStore((state) => state.language);

  return (
    <div className="flex gap-2 group items-center">
      <button
        type="button"
        aria-label={getTranslation(language, "closeWindow")}
        title={getTranslation(language, "closeWindow")}
        className="w-3.5 h-3.5 rounded-full bg-[#ff5f57] border border-[#e0443e] cursor-pointer flex items-center justify-center hover:brightness-90 active:scale-90 transition-transform"
        onClick={(e) => {
          e.stopPropagation();
          closeWindow(target);
        }}
      >
        <span className="opacity-0 group-hover:opacity-100 text-[9px] font-bold text-black/60 leading-none">×</span>
      </button>

      <button
        type="button"
        aria-label={getTranslation(language, "minimizeWindow")}
        title={getTranslation(language, "minimizeWindow")}
        className="w-3.5 h-3.5 rounded-full bg-[#febc2e] border border-[#dba037] cursor-pointer flex items-center justify-center hover:brightness-90 active:scale-90 transition-transform"
        onClick={(e) => {
          e.stopPropagation();
          minimizeWindow(target);
        }}
      >
        <span className="opacity-0 group-hover:opacity-100 text-[9px] font-bold text-black/60 leading-none">−</span>
      </button>

      <button
        type="button"
        aria-label={getTranslation(language, "maximizeWindow")}
        title={getTranslation(language, "maximizeWindow")}
        className="w-3.5 h-3.5 rounded-full bg-[#28c840] border border-[#1aab29] cursor-pointer flex items-center justify-center hover:brightness-90 active:scale-90 transition-transform"
        onClick={(e) => {
          e.stopPropagation();
          toggleMaximizeWindow(target);
        }}
      >
        <span className="opacity-0 group-hover:opacity-100 text-[7px] font-bold text-black/60 leading-none">↗</span>
      </button>
    </div>
  );
};

export default WindowControlls;
