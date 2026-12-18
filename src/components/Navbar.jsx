import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { useLanguageStore } from "#store/language.js";
import { useThemeStore } from "#store/theme.js";
import { getTranslation } from "#constants/translations.js";
import useWindowStore from "#store/window";
import { locations } from "#constants/index.js";

const Navbar = () => {
  const { openWindow } = useWindowStore();
  const language = useLanguageStore((state) => state.language);
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const navLinks = getTranslation(language, "navLinks");

  const [now, setNow] = useState(() => dayjs());

  useEffect(() => {
    const interval = setInterval(() => setNow(dayjs()), 30000);
    return () => clearInterval(interval);
  }, []);

  const handleOpenNav = (type) => {
    if (type === "finder") {
      openWindow("finder", { ...locations.work, isSpecialView: false });
      return;
    }
    openWindow(type);
  };

  return (
    <nav>
      <div>
        <img src="/images/logo.svg" alt="logo" />
        <p className="font-bold">Alfredo Portfolio</p>
        <ul>
          {navLinks.map(({ id, name, type }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => handleOpenNav(type)}
                className="text-sm cursor-pointer hover:underline transition-all bg-transparent"
                style={{ color: "var(--text-primary)" }}
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <ul>
          <li>
            <button
              type="button"
              onClick={toggleLanguage}
              className="language-btn"
              title={language === "es" ? "Change to English" : "Cambiar a Español"}
            >
              {language === "es" ? "EN" : "ES"}
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => openWindow("finder", { ...locations.work, isSpecialView: false })}
              className="icon-btn cursor-pointer"
              aria-label={getTranslation(language, "openSearch")}
              title={getTranslation(language, "openSearch")}
            >
              <img src="/icons/search.svg" className="nav-icon" alt="" />
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => openWindow("about", { ...locations.about, isSpecialView: true })}
              className="icon-btn cursor-pointer"
              aria-label={getTranslation(language, "openProfile")}
              title={getTranslation(language, "openProfile")}
            >
              <img src="/icons/user.svg" className="nav-icon" alt="" />
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={toggleTheme}
              className="icon-highlight cursor-pointer flex items-center justify-center"
              aria-label={theme === "dark" ? getTranslation(language, "themeLight") : getTranslation(language, "themeDark")}
              title={theme === "dark" ? getTranslation(language, "themeLight") : getTranslation(language, "themeDark")}
            >
              <img src="/icons/mode.svg" alt="" className="w-4 h-4" />
            </button>
          </li>
        </ul>
        <time dateTime={now.toISOString()}>{now.format("DD/MM/YYYY HH:mm")}</time>
      </div>
    </nav>
  );
};

export default Navbar;
