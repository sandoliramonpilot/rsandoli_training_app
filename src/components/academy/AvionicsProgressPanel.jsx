import React from "react";
import { Link } from "react-router-dom";
import { AW119_AVIONICS_SECTIONS } from "@/lib/aw119AvionicsData";
import { useAvionicsProgress } from "@/lib/aw119AvionicsProgress";
import { Monitor, ChevronRight, BookOpen, CheckCircle2 } from "lucide-react";

const ACCENT = {
  sky: { text: "text-sky-300" },
  emerald: { text: "text-emerald-300" },
};

export default function AvionicsProgressPanel({ profileValue }) {
  const { sectionProgress } = useAvionicsProgress();

  if (profileValue !== "AW119") return null;

  const rows = AW119_AVIONICS_SECTIONS.map((section) => ({
    section,
    progress: sectionProgress(section),
  }));

  const done = rows.reduce((sum, r) => sum + r.progress.done, 0);
  const total = rows.reduce((sum, r) => sum + r.progress.total, 0);
  const percent = total ? Math.round((done / total) * 100) : 0;

  return (
    <section className="bg-[#1A1D25] rounded-2xl border border-slate-700/60 p-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Monitor className="w-4 h-4 text-amber-400" />
          <h2 className="text-sm font-semibold text-slate-100">Progresso em Aviônicos</h2>
        </div>
        <Link
          to="/academy/avionicos"
          className="inline-flex items-center gap-1 text-xs font-medium text-amber-400 hover:text-amber-300"
        >
          Abrir <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1.5">
          <span>{done} de {total} aulas estudadas</span>
          <span className="font-medium text-slate-300">{percent}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-slate-700/50 overflow-hidden">
          <div
            className="h-full bg-amber-500 transition-all duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      <div className="space-y-3">
        {rows.map(({ section, progress }) => {
          const accent = ACCENT[section.accent] || ACCENT.sky;
          const complete = progress.total > 0 && progress.done === progress.total;
          return (
            <div
              key={section.id}
              className="rounded-xl border border-slate-700/40 bg-[#12141A] px-3.5 py-3"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-200">
                  {complete
                    ? <CheckCircle2 className={`w-3.5 h-3.5 ${accent.text}`} />
                    : <BookOpen className="w-3.5 h-3.5 text-slate-500" />}
                  {section.shortName}
                </span>
                <span className="text-[11px] text-slate-500">
                  {progress.done}/{progress.total} · {progress.percent}%
                </span>
              </div>
              <div className="h-1 rounded-full bg-slate-700/50 overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${complete ? "bg-emerald-500" : "bg-amber-500"}`}
                  style={{ width: `${progress.percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
