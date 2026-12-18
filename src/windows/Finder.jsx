import { useEffect, useState } from "react";
import WindowControlls from "#components/WindowControlls.jsx";
import { locations } from "#constants";
import { getTranslation } from "#constants/translations.js";
import { Search, X } from "lucide-react";
import clsx from "clsx";
import useWindowStore from "#store/window.js";
import { useLanguageStore } from "#store/language.js";

const UI_TEXT = {
  es: {
    back: "← Atrás",
    rootName: "Carpetas",
    favorites: "Favoritos",
    empty: "Esta carpeta está vacía",
  },
  en: {
    back: "← Back",
    rootName: "Folders",
    favorites: "Favorites",
    empty: "This folder is empty",
  },
};

const Finder = ({ id }) => {
  const { openWindow, windows } = useWindowStore();
  const language = useLanguageStore((state) => state.language);
  const [activeLocation, setActiveLocation] = useState(null);
  const [pathStack, setPathStack] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const text = UI_TEXT[language] ?? UI_TEXT.es;

  const windowId = id || "finder";
  const finderWindow = windows[windowId];

  const getLocalizedName = (item) => {
    if (!item) return "";
    return language === "en" && item.nameEn ? item.nameEn : item.name;
  };

  const findPath = (nodes, targetId, accumulator = []) => {
    if (!nodes) return null;
    const arrayNodes = Array.isArray(nodes) ? nodes : Object.values(nodes);

    for (const node of arrayNodes) {
      if (!node) continue;
      const newPath = [...accumulator, node];
      if (node.id === targetId) {
        return newPath;
      }
      if (node.children) {
        const found = findPath(node.children, targetId, newPath);
        if (found) return found;
      }
    }
    return null;
  };

  const getPathForLocation = (location) => {
    if (!location) return [];
    const path = findPath(locations, location.id);
    return path || [location];
  };

  const canGoBack = pathStack.length > 1;

  const goBack = () => {
    if (!canGoBack) return;
    const nextPath = pathStack.slice(0, -1);
    setPathStack(nextPath);
    setActiveLocation(nextPath[nextPath.length - 1]);
    setSearchQuery("");
  };

  const navigateToPathIndex = (index) => {
    const nextPath = pathStack.slice(0, index + 1);
    setPathStack(nextPath);
    setActiveLocation(nextPath[nextPath.length - 1]);
    setSearchQuery("");
  };

  const handleSelectLocation = (location) => {
    setActiveLocation(location);
    setPathStack(getPathForLocation(location));
    setSearchQuery("");
  };

  const getValidLocation = (location) => {
    if (!location || !Array.isArray(location.children) || location.children.length === 0) {
      return locations.work;
    }
    return location;
  };

  useEffect(() => {
    if (finderWindow?.isOpen) {
      const safeLocation = getValidLocation(finderWindow.data);
      setActiveLocation(safeLocation);
      setPathStack(getPathForLocation(safeLocation));
      setSearchQuery("");
    } else {
      setActiveLocation(null);
      setPathStack([]);
      setSearchQuery("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finderWindow?.isOpen, finderWindow?.data]);

  const isSpecialView = activeLocation?.isSpecialView === true;

  const openItem = (item) => {
    if (item.fileType === "pdf") return openWindow("resume");
    if (item.fileType === "safari") return openWindow("safari");
    if (item.fileType === "contact") return openWindow("contact");
    if (item.fileType === "work") return handleSelectLocation(locations.work);
    if (item.kind === "folder") {
      setActiveLocation(item);
      setPathStack((prev) => [...prev, item]);
      setSearchQuery("");
      return;
    }
    if (["fig", "url"].includes(item.fileType) && item.href) {
      return window.open(item.href, "_blank", "noopener,noreferrer");
    }
    openWindow(`${item.fileType}${item.kind}`, item);
  };

  const visibleChildren = (activeLocation?.children || []).filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const nameMatch = getLocalizedName(item).toLowerCase().includes(q);
    const summaryMatch = (item.summary || "").toLowerCase().includes(q) || (item.summaryEn || "").toLowerCase().includes(q);
    const techMatch = Array.isArray(item.tech) && item.tech.some((t) => t.toLowerCase().includes(q));
    return nameMatch || summaryMatch || techMatch;
  });

  const renderList = (name, items) => {
    if (!items) return null;
    const itemsArray = Array.isArray(items) ? items : Object.values(items);
    const filteredItems = itemsArray.filter((item) => item.type !== "about" && item.id !== "folder-about");

    return (
      <div className="mb-4">
        <h3 className="px-4 py-2 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
          {name}
        </h3>
        <ul className="px-2 space-y-1">
          {filteredItems.map((item) => {
            const isActive = item.id === activeLocation?.id || pathStack[0]?.id === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleSelectLocation(item)}
                  className={clsx(
                    "w-full flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition-all duration-200 text-left",
                    isActive
                      ? "bg-blue-500/15 text-blue-500 font-semibold"
                      : "hover:bg-black/5 dark:hover:bg-white/10"
                  )}
                  style={!isActive ? { color: "var(--text-primary)" } : undefined}
                >
                  {item.icon && <img src={item.icon} className="w-4 h-4 object-contain shrink-0" alt="" />}
                  <span className="text-sm truncate">{getLocalizedName(item)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  };

  return (
    <div
      className="flex flex-col h-full w-full rounded-xl overflow-hidden font-sans shadow-xl"
      style={{ backgroundColor: "var(--window-bg)", color: "var(--text-primary)" }}
    >
      <div
        id="window-header"
        className="flex items-center justify-between gap-3 px-4 py-3 draggable-area"
        style={{ backgroundColor: "var(--window-header-bg)", borderBottom: "1px solid var(--border-color)" }}
      >
        <WindowControlls target="finder" />

        <div
          className="flex items-center rounded-md px-3 py-1.5 shadow-sm w-56 border transition-colors"
          style={{ backgroundColor: "var(--surface-card)", borderColor: "var(--border-color)" }}
        >
          <Search className="w-3.5 h-3.5 mr-2 shrink-0" style={{ color: "var(--text-secondary)" }} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={getTranslation(language, "finderSearchPlaceholder")}
            aria-label={getTranslation(language, "finderSearchPlaceholder")}
            className="w-full bg-transparent text-xs focus:outline-none"
            style={{ color: "var(--text-primary)" }}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="ml-1 opacity-60 hover:opacity-100 cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="w-10" />
      </div>

      <div className="flex flex-1 overflow-hidden">
        {!isSpecialView && (
          <div
            className="w-52 backdrop-blur-sm overflow-y-auto py-4 shrink-0 border-r"
            style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)" }}
          >
            {renderList(text.favorites, locations)}
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-6" style={{ backgroundColor: "var(--window-bg)" }}>
          <div className="mb-4 flex items-center justify-between gap-3">
            {canGoBack ? (
              <button
                type="button"
                onClick={goBack}
                className="px-2.5 py-1 text-xs rounded-md border transition-all cursor-pointer hover:opacity-80"
                style={{
                  backgroundColor: "var(--surface-card)",
                  borderColor: "var(--border-color)",
                  color: "var(--text-primary)",
                }}
              >
                {text.back}
              </button>
            ) : (
              <div />
            )}

            <div className="text-xs truncate" style={{ color: "var(--text-secondary)" }}>
              {pathStack.length > 0
                ? pathStack.map((node, index) => (
                    <span key={node.id} className="inline-flex items-center">
                      <button
                        type="button"
                        onClick={() => navigateToPathIndex(index)}
                        className={clsx(
                          "hover:underline focus:outline-none cursor-pointer",
                          index === pathStack.length - 1 ? "font-semibold hover:no-underline cursor-default" : "text-blue-500"
                        )}
                        style={index === pathStack.length - 1 ? { color: "var(--text-primary)" } : undefined}
                        disabled={index === pathStack.length - 1}
                      >
                        {getLocalizedName(node)}
                      </button>
                      {index < pathStack.length - 1 && <span className="mx-1">/</span>}
                    </span>
                  ))
                : text.rootName}
            </div>
          </div>

          <h2 className="text-xl font-bold mb-6 px-2" style={{ color: "var(--text-primary)" }}>
            {getLocalizedName(activeLocation) || text.rootName}
          </h2>

          <ul className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-6 auto-rows-min">
            {visibleChildren.length > 0 ? (
              visibleChildren.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => openItem(item)}
                    className="w-full group flex flex-col items-center p-3 rounded-xl hover:bg-blue-500/10 cursor-pointer transition-all duration-200"
                  >
                    <div className="w-16 h-16 flex items-center justify-center mb-3 transition-transform group-hover:scale-105">
                      <img
                        src={item.icon}
                        alt={getLocalizedName(item)}
                        className="w-full h-full object-contain drop-shadow-sm"
                      />
                    </div>
                    <p
                      className="text-xs text-center font-medium leading-snug line-clamp-2 w-full wrap-break-words group-hover:text-blue-500 px-1"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {getLocalizedName(item)}
                    </p>
                  </button>
                </li>
              ))
            ) : (
              <div className="col-span-full h-64 flex flex-col items-center justify-center" style={{ color: "var(--text-secondary)" }}>
                <div className="w-16 h-16 mb-4 opacity-20 bg-gray-400 rounded-full" />
                <p>{searchQuery ? getTranslation(language, "noResults") : text.empty}</p>
              </div>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Finder;
