import { useState, useEffect, useRef } from "react";
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import { techStack } from "#constants";
import { getTranslation } from "#constants/translations.js";
import { useLanguageStore } from "#store/language.js";
import { useWindowStore } from "#store/window.js";
import { Check, Flag, ChevronRight, Terminal as TerminalIcon } from "lucide-react";
import WindowControlls from "#components/WindowControlls.jsx";

const Terminal = () => {
  const language = useLanguageStore((state) => state.language);
  const isOpen = useWindowStore((state) => state.windows?.terminal?.isOpen);

  const [step, setStep] = useState(0);
  const timeoutsRef = useRef([]);

  const addTimeout = (callback, delay) => {
    const id = setTimeout(callback, delay);
    timeoutsRef.current.push(id);
  };

  useEffect(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];

    if (!isOpen) return;

    addTimeout(() => setStep(0), 0);
    addTimeout(() => {
      setStep(1);

      techStack.forEach((_, index) => {
        const delay = (index + 1) * 180;
        addTimeout(() => {
          setStep(index + 2);
          if (index === techStack.length - 1) {
            addTimeout(() => setStep(techStack.length + 2), 300);
          }
        }, delay);
      });
    }, 250);

    return () => {
      timeoutsRef.current.forEach(clearTimeout);
      timeoutsRef.current = [];
    };
  }, [isOpen]);

  const showCommand = isOpen && step >= 1;
  const visibleItemsCount = isOpen ? Math.min(Math.max(step - 1, 0), techStack.length) : 0;
  const showFooter = isOpen && step >= techStack.length + 2;

  return (
    <div className="flex flex-col h-full w-full bg-[#0c0c0c]/95 backdrop-blur-md font-mono text-sm text-[#d1d1d1] overflow-hidden shadow-2xl shadow-black/50 rounded-xl">
      <div
        id="window-header"
        className="flex items-center gap-4 px-4 py-2.5 bg-[#1a1a1a]! border-b! border-white/10! draggable-area select-none"
      >
        <WindowControlls target="terminal" />
        <div className="flex items-center gap-2 text-xs text-gray-400 font-semibold">
          <TerminalIcon size={13} strokeWidth={2.5} />
          <span>alfredo — zsh — 80×24</span>
        </div>
        <div className="w-12" />
      </div>

      <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
        {showCommand && (
          <div className="mb-6">
            <p className="flex items-center flex-wrap gap-x-2 gap-y-1 leading-relaxed">
              <span className="text-[#5af78e] font-bold">@Alfredo</span>
              <span className="text-[#f3f99d] font-bold">%</span>
              <span className="text-white">{getTranslation(language, "terminalCommand")}</span>
              {!showFooter && (
                <span className="w-2.5 h-5 bg-[#5af78e] animate-pulse shadow-[0_0_8px_#5af78e]" />
              )}
            </p>
          </div>
        )}

        <div
          className={`border border-white/10 rounded-lg overflow-hidden bg-white/3 transition-opacity duration-500 ${
            visibleItemsCount > 0 ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="grid grid-cols-[190px_1fr] bg-white/5 px-5 py-3 border-b border-white/10 text-[#57c7ff] font-bold uppercase tracking-wider text-[10px] select-none">
            <span>{getTranslation(language, "terminalCategory")}</span>
            <span>{getTranslation(language, "terminalDetected")}</span>
          </div>

          <ul className="divide-y divide-white/5">
            {techStack.slice(0, visibleItemsCount).map(({ category, categoryEn, items }) => (
              <li
                key={category}
                className="grid grid-cols-[190px_1fr] items-start px-5 py-4 hover:bg-white/4 transition-all"
              >
                <div className="flex items-center gap-2 text-[#5af78e]">
                  <ChevronRight size={16} className="opacity-70 shrink-0" strokeWidth={2.5} />
                  <h3 className="font-bold text-sm tracking-wide">
                    {language === "en" && categoryEn ? categoryEn : category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2 pl-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="text-gray-200 bg-white/10 px-2 py-0.5 rounded text-[11px] border border-white/5"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {showFooter && (
          <div className="mt-8 pt-4 border-t border-white/10 flex flex-col gap-1.5 text-[11px] text-gray-400">
            <p className="flex items-center gap-2">
              <Check size={14} className="text-[#5af78e]" strokeWidth={3} />
              <span className="text-gray-300 font-medium">
                {techStack.length} / {techStack.length} {getTranslation(language, "terminalModulesLoaded")}
              </span>
              <span className="text-[#5af78e] font-bold">[OK]</span>
            </p>
            <p className="flex items-center gap-2">
              <Flag size={12} className="text-[#ff5c57]" strokeWidth={2.5} />
              <span>
                {getTranslation(language, "terminalExecTime")} {(techStack.length * 200 + 650) / 1000}s
              </span>
            </p>
            <p className="mt-3 text-[#57c7ff] opacity-70">
              <span className="text-[#5af78e] mr-2">➜</span>
              Last login:{" "}
              {new Date().toLocaleDateString(language === "en" ? "en-US" : "es-AR", {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}{" "}
              on ttys001
            </p>
            <p className="mt-4 flex items-center gap-2">
              <span className="text-[#5af78e] font-bold">@Alfredo</span>
              <span className="text-[#f3f99d] font-bold">%</span>
              <span className="w-2.5 h-5 bg-[#5af78e] animate-pulse shadow-[0_0_8px_#5af78e]" />
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const TerminalWindow = WindowWrapper(Terminal, "terminal");
export default TerminalWindow;
