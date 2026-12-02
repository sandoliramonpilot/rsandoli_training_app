import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useProfile } from "@/lib/ProfileContext";
import BackToDashboard from "@/components/BackToDashboard";
import { AW119_AVIONICS_SECTIONS } from "@/lib/aw119AvionicsData";
import { useAvionicsProgress } from "@/lib/aw119AvionicsProgress.js";
import {
  ArrowLeft, Download, Loader2, RefreshCw, Search, CheckCircle2, Circle,
  AlertTriangle, BookOpen, Filter,
} from "lucide-react";

// ---------- helpers de CSV ----------

const CSV_HEADER = ["Seção", "Capítulo", "Código da aula", "Aula", "Estudada", "Estudada em"];

function csvCell(value) {
  const s = value == null ? "" : String(value);
  return /[;"\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function formatDateTime(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("pt-BR", {
    day: "2-digit", month: "2-digit", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

function downloadCsv(rows) {
  const lines = [
    CSV_HEADER,
    ...rows.map((r) => [
      r.sectionName,
      r.chapterTitle,
      r.lesson.id,
      r.lesson.title,
      r.studied ? "Sim" : "Não",
      formatDateTime(r.studiedAt),
    ]),
  ];
  const csv = "\uFEFF" + lines.map((l) => l.map(csvCell).join(";")).join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `progresso-avionicos-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// ---------- página ----------

export default function ProgressoAvionicos() {
  const { profileValue } = useProfile();
  const { studiedMap, syncing, refresh } = useAvionicsProgress();

  const isAW119 = profileValue === "AW119";

  const [sectionFilter, setSectionFilter] = useState("all");
  const [chapterFilter, setChapterFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [query, setQuery] = useState("");

  // Todas as aulas achatadas, com seção e capítulo resolvidos.
  const allRows = useMemo(() => {
    const rows = [];
    for (const section of AW119_AVIONICS_SECTIONS) {
      for (const chapter of section.chapters) {
        for (const lesson of chapter.lessons) {
          const entry = studiedMap[lesson.id];
          rows.push({
            sectionId: section.id,
            sectionName: section.shortName,
            chapterId: chapter.id,
            chapterTitle: chapter.title,
            lesson,
            studied: !!entry,
            studiedAt: entry?.studied_at || null,
          });
        }
      }
    }
    return rows;
  }, [studiedMap]);

  // Capítulos disponíveis conforme a seção escolhida.
  const chapterOptions = useMemo(() => {
    const sections =
      sectionFilter === "all"
        ? AW119_AVIONICS_SECTIONS
        : AW119_AVIONICS_SECTIONS.filter((s) => s.id === sectionFilter);
    return sections.map((s) => ({
      section: s,
      chapters: s.chapters,
    }));
  }, [sectionFilter]);

  const filtered = useMemo(() => {
    let list = allRows;
    if (sectionFilter !== "all") list = list.filter((r) => r.sectionId === sectionFilter);
    if (chapterFilter !== "all") list = list.filter((r) => r.chapterId === chapterFilter);
    if (statusFilter === "studied") list = list.filter((r) => r.studied);
    if (statusFilter === "pending") list = list.filter((r) => !r.studied);
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (r) =>
          r.lesson.title.toLowerCase().includes(q) ||
          r.chapterTitle.toLowerCase().includes(q) ||
          r.lesson.id.toLowerCase().includes(q)
      );
    }
    return list;
  }, [allRows, sectionFilter, chapterFilter, statusFilter, query]);

  const totals = useMemo(() => {
    const total = filtered.length;
    const done = filtered.filter((r) => r.studied).length;
    return { total, done, pending: total - done, percent: total ? Math.round((done / total) * 100) : 0 };
  }, [filtered]);

  const handleSectionChange = (value) => {
    setSectionFilter(value);
    setChapterFilter("all");
  };

  if (!isAW119) {
    return (
      <div className="bg-[#1A1D25] rounded-2xl border border-slate-700/60 px-6 py-16 text-center">
        <AlertTriangle className="w-10 h-10 text-amber-500/60 mx-auto mb-3" />
        <p className="text-sm text-slate-400">Módulo disponível apenas para o perfil AW119.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <Link
          to="/academy/avionicos"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-amber-300"
        >
          <ArrowLeft className="w-4 h-4" /> Aviônicos
        </Link>
        <span className="text-slate-600">/</span>
        <span className="text-slate-300">Progresso consolidado</span>
      </div>

      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-amber-500 font-semibold">Academy</p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mt-1 bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
            Progresso detalhado
          </h1>
          <p className="text-slate-400 mt-2 text-sm max-w-2xl">
            Situação de estudo por aula, com filtro por seção, capítulo e exportação em CSV.
          </p>
        </div>
        <BackToDashboard />
      </header>

      {/* Resumo */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-[#1A1D25] rounded-2xl border border-slate-700/60 p-4">
          <p className="text-xs text-slate-500">Aulas no filtro</p>
          <p className="text-2xl font-bold text-slate-100 mt-1">{totals.total}</p>
        </div>
        <div className="bg-[#1A1D25] rounded-2xl border border-emerald-500/30 p-4">
          <p className="text-xs text-slate-500">Estudadas</p>
          <p className="text-2xl font-bold text-emerald-300 mt-1">{totals.done}</p>
        </div>
        <div className="bg-[#1A1D25] rounded-2xl border border-slate-700/60 p-4">
          <p className="text-xs text-slate-500">Pendentes</p>
          <p className="text-2xl font-bold text-slate-100 mt-1">{totals.pending}</p>
        </div>
        <div className="bg-[#1A1D25] rounded-2xl border border-amber-500/30 p-4">
          <p className="text-xs text-slate-500">Conclusão</p>
          <p className="text-2xl font-bold text-amber-300 mt-1">{totals.percent}%</p>
        </div>
      </div>

      {/* Filtros */}
      <section className="bg-[#1A1D25] rounded-2xl border border-slate-700/60 p-4 space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
          <Filter className="w-3.5 h-3.5" /> Filtros
        </div>

        <div className="flex flex-col md:flex-row gap-2">
          <select
            value={sectionFilter}
            onChange={(e) => handleSectionChange(e.target.value)}
            className="bg-[#12141A] border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-slate-200"
          >
            <option value="all">Todas as seções</option>
            {AW119_AVIONICS_SECTIONS.map((s) => (
              <option key={s.id} value={s.id}>{s.shortName}</option>
            ))}
          </select>

          <select
            value={chapterFilter}
            onChange={(e) => setChapterFilter(e.target.value)}
            className="bg-[#12141A] border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-slate-200"
          >
            <option value="all">Todos os capítulos</option>
            {chapterOptions.map((group) => (
              <optgroup key={group.section.id} label={group.section.shortName}>
                {group.chapters.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.order}. {c.title}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>

          <div className="inline-flex bg-[#12141A] border border-slate-700/60 rounded-lg p-1 text-xs">
            {[
              { v: "all", label: "Todas" },
              { v: "studied", label: "Estudadas" },
              { v: "pending", label: "Pendentes" },
            ].map((f) => (
              <button
                key={f.v}
                onClick={() => setStatusFilter(f.v)}
                className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                  statusFilter === f.v ? "bg-amber-500 text-slate-900" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="relative flex-1 min-w-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por aula, capítulo ou código…"
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#12141A] border border-slate-700/60 text-sm text-slate-200 placeholder:text-slate-500"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button
            onClick={refresh}
            disabled={syncing}
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-300 disabled:opacity-60 transition-colors"
          >
            {syncing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
            {syncing ? "Sincronizando…" : "Atualizar do servidor"}
          </button>

          <button
            onClick={() => downloadCsv(filtered)}
            disabled={filtered.length === 0}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-amber-500/15 text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 disabled:opacity-40 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Exportar CSV ({filtered.length})
          </button>
        </div>

        <p className="text-[11px] text-slate-500">
          O CSV exporta exatamente as linhas visíveis, respeitando os filtros atuais.
        </p>
      </section>

      {/* Tabela */}
      {filtered.length === 0 ? (
        <div className="bg-[#1A1D25] rounded-2xl border border-slate-700/60 px-6 py-16 text-center">
          <BookOpen className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-sm text-slate-500">Nenhuma aula corresponde aos filtros atuais.</p>
        </div>
      ) : (
        <div className="bg-[#1A1D25] rounded-2xl border border-slate-700/60 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#12141A] text-[11px] uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="text-left px-4 py-2.5 font-semibold">Aula</th>
                  <th className="text-left px-4 py-2.5 font-semibold">Capítulo</th>
                  <th className="text-left px-4 py-2.5 font-semibold">Seção</th>
                  <th className="text-left px-4 py-2.5 font-semibold">Situação</th>
                  <th className="text-left px-4 py-2.5 font-semibold">Estudada em</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/40">
                {filtered.map((r) => (
                  <tr key={r.lesson.id} className="hover:bg-white/[0.02]">
                    <td className="px-4 py-2.5">
                      <Link
                        to={`/academy/avionicos/${r.sectionId}/${r.lesson.id}`}
                        className={`hover:text-amber-300 transition-colors ${
                          r.studied ? "text-slate-400" : "text-slate-200"
                        }`}
                      >
                        <span className="text-[11px] text-slate-500 mr-2">{r.lesson.order}.</span>
                        {r.lesson.title}
                      </Link>
                    </td>
                    <td className="px-4 py-2.5 text-xs text-slate-500 whitespace-nowrap">{r.chapterTitle}</td>
                    <td className="px-4 py-2.5 text-xs text-slate-500 whitespace-nowrap">{r.sectionName}</td>
                    <td className="px-4 py-2.5 whitespace-nowrap">
                      {r.studied ? (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-300">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Estudada
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                          <Circle className="w-3.5 h-3.5" /> Pendente
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-slate-500 whitespace-nowrap">
                      {r.studiedAt ? formatDateTime(r.studiedAt) : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}