import WindowWrapper from "#hoc/WindowWrapper";
import { WindowControlls } from "#components";
import { Download } from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";
import { useLanguageStore } from "#store/language.js";
import { getTranslation } from "#constants/translations.js";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

const Resumen = () => {
  const language = useLanguageStore((state) => state.language);
  const resumeUrl = getTranslation(language, "resumeUrl");
  const resumeTitle = getTranslation(language, "resumeTitle");

  return (
    <div className="flex flex-col h-full w-full" style={{ backgroundColor: "var(--window-bg)" }}>
      <div id="window-header">
        <WindowControlls target="resume" />
        <h3 className="flex-1 text-center font-medium" style={{ color: "var(--text-primary)" }}>
          {resumeTitle}
        </h3>

        <a
          href={resumeUrl}
          download
          className="download-icon"
          aria-label={getTranslation(language, "downloadResume")}
          title={getTranslation(language, "downloadResume")}
        >
          <Download size={18} />
        </a>
      </div>

      <div className="resume-pdf-viewer flex-1 overflow-auto flex justify-center py-4">
        <Document
          file={resumeUrl}
          loading={
            <p className="text-sm py-12" style={{ color: "var(--text-secondary)" }}>
              {getTranslation(language, "loadingPdf")}
            </p>
          }
          error={
            <div className="text-center py-12 px-6 space-y-3">
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                {getTranslation(language, "pdfError")}
              </p>
              <a
                href={resumeUrl}
                download
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold"
              >
                <Download size={14} />
                <span>{getTranslation(language, "downloadResume")}</span>
              </a>
            </div>
          }
        >
          <Page pageNumber={1} renderTextLayer renderAnnotationLayer scale={1.1} />
        </Document>
      </div>
    </div>
  );
};

const ResumenWindow = WindowWrapper(Resumen, "resume");

export default ResumenWindow;
