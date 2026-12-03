import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AW119_AVIONICS_SECTIONS } from "@/lib/aw119AvionicsData";
import { useAvionicsProgress } from "@/lib/aw119AvionicsProgress.js";
import { Monitor, ChevronRight, BookOpen, CheckCircle2, Loader2, RefreshCw, } from "lucide-react";

const ACCENT = {
  sky: { text: "text-sky-300" },
  emerald: { text: "text-emerald-300" },
};

export default function AvionicsProgressPanel({ profileValue }) {
  const { sectionProgress, syncing, refresh } = useAvionicsProgress();

  // Marca o fim da sincronização sem exibir "Sincronizado" antes da 1ª leitura.
  const [lastSync, setLastSync] = useState(null);
  const wasSyncing = useRef(false);

  useEffect(() => {
    if (syncing) {
      wasSyncing.current = true;
      return;
    }
    if (wasSyncing.current) {
      wasSyncing.current = false;
      setLastSync(new Date());
    }
  }, [syncing]);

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
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Monitor className="w-4 h-4 text-amber-400" />
          <h2 className="text-xs font-semibold text-slate-100">Progresso em Aviônicos</h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={refresh}
            disabled={syncing}
            title={syncing ? "Sincronizando progresso…" : "Progresso sincronizado. Clique para atualizar."}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-medium transition-colors ${
              syncing
                ? "border-sky-500/30 bg-sky-500/10 text-sky-300"
                : "border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
            }`}
          >
            {syncing ? (
              <>
                <Loader2 className="w-3 h-3 animate-spin" />
                Sincronizando…
              </>
            ) : (
              <>
                <RefreshCw className="w-3 h-3" />
                Sincronizado
                {lastSync && (
                  <span className="text-emerald-400/70">
                    · {lastSync.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
                  </span>
                )}
              </>
            )}
          </button>
        </div>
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
            <div key={section.id} className="rounded-xl border border-slate-700/40 bg-[#12141A] px-3.5 py-3">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-200">
                  {complete ? (
                    <CheckCircle2 className={`w-3.5 h-3.5 ${accent.text}`} />
                  ) : (
                    <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                  )}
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

      <div className="flex items-center justify-between gap-3 mt-4 pt-3 border-t border-slate-700/40">
        <Link
          to="/progresso-avionicos"
          className="inline-flex items-center gap-1 text-xs font-medium text-amber-400 hover:text-amber-300"
        >
          Progresso detalhado <ChevronRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          to="/academy/avionicos"
          className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
        >
          Abrir Academy
        </Link>
      </div>
    </section>
  );
}