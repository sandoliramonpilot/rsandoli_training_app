import { Link } from "react-router-dom";
import React, { useMemo, useState } from "react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { useProfile } from "@/lib/ProfileContext";
import BackToDashboard from "@/components/BackToDashboard";
import {
  AW119_AVIONICS_SECTIONS,
  getAW119AvionicsSection,
  countSectionLessons,
} from "@/lib/aw119AvionicsData";
import { useAvionicsProgress } from "@/lib/aw119AvionicsProgress.js";
import {
  Monitor, ChevronRight, ChevronDown, ArrowLeft, Upload, FileText,
  Loader2, CheckCircle2, Circle, AlertTriangle, BookOpen, RotateCcw, BarChart3,
} from "lucide-react";

const ACCENT = {
  sky: {
    ring: "border-sky-500/30",
    bg: "bg-sky-500/15",
    text: "text-sky-300",
    grad: "from-sky-500/20 to-transparent",
  },
  emerald: {
    ring: "border-emerald-500/30",
    bg: "bg-emerald-500/15",
    text: "text-emerald-300",
    grad: "from-emerald-500/20 to-transparent",
  },
};

export default function AcademyAvionicos() {
  const { user } = useAuth();
  const { profileValue } = useProfile();

  const [activeSectionId, setActiveSectionId] = useState(null);
  const [openChapters, setOpenChapters] = useState({});
  const [docs, setDocs] = useState(null);
  const [uploading, setUploading] = useState(null);
  const [toast, setToast] = useState(null);
  const { syncing, refresh } = useAvionicsProgress();

  const isAW119 = profileValue === "AW119";

  const loadDocs = async () => {
    const list = await base44.entities.TrainingDocument
      .filter({ aircraftProfile: profileValue })
      .catch(() => []);
    setDocs(list || []);
  };
function SyncBadge({ syncing, onRefresh }) {
  return (
    <button
      onClick={onRefresh}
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
          <CheckCircle2 className="w-3 h-3" />
          Sincronizado
        </>
      )}
    </button>
  );
}
  React.useEffect(() => {
    if (isAW119) loadDocs();
  }, [isAW119, profileValue]);

  const docsByLesson = useMemo(() => {
    const map = {};
    (docs || []).forEach((d) => {
      if (!d.chapter) return;
      if (!map[d.chapter]) map[d.chapter] = [];
      map[d.chapter].push(d);
    });
    return map;
  }, [docs]);

  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const toggleChapter = (chapterId) => {
    setOpenChapters((prev) => ({ ...prev, [chapterId]: !prev[chapterId] }));
  };

  const handleUpload = async (lesson, files) => {
    if (!files?.length) return;
    setUploading(lesson.id);
    try {
      for (const file of files) {
        const { file_url } = await base44.integrations.Core.UploadFile({ file });
        await base44.entities.TrainingDocument.create({
          title: `${lesson.title} — ${file.name}`,
          discipline: activeSectionId,
          chapter: lesson.id,
          file_uri: file_url,
          file_name: file.name,
          aircraftProfile: profileValue,
          approval_status: "pending_review",
        });
      }
      await loadDocs();
      flash("Material enviado para aprovação.");
    } catch (err) {
      flash(err?.message || "Falha no envio.");
    } finally {
      setUploading(null);
    }
  };

  if (!isAW119) {
    return (
      <div className="bg-[#1A1D25] rounded-2xl border border-slate-700/60 px-6 py-16 text-center">
        <AlertTriangle className="w-10 h-10 text-amber-500/60 mx-auto mb-3" />
        <p className="text-sm text-slate-400">Módulo disponível apenas para o perfil AW119.</p>
      </div>
    );
  }

  const activeSection = activeSectionId ? getAW119AvionicsSection(activeSectionId) : null;

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-amber-500 font-semibold">Academy</p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mt-1 bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
            Aviônicos
          </h1>
          <p className="text-slate-400 mt-2 text-sm max-w-2xl">
            Aulas teóricas dos sistemas de aviônicos do AW119 — IDU-680 e G-1000.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <SyncBadge syncing={syncing} onRefresh={refresh} />
          <BackToDashboard />
        </div>
      </header>

      {!activeSection ? (
        <div className="grid sm:grid-cols-2 gap-5">
          {AW119_AVIONICS_SECTIONS.map((section) => {
            const a = ACCENT[section.accent] || ACCENT.sky;
            const total = countSectionLessons(section);
            return (
              <button
                key={section.id}
                onClick={() => setActiveSectionId(section.id)}
                className={`text-left bg-[#1A1D25] rounded-2xl border ${a.ring} p-6 hover:border-amber-500/40 transition-colors`}
              >
                <div className={`w-12 h-12 rounded-xl border ${a.ring} ${a.bg} flex items-center justify-center mb-4`}>
                  <Monitor className={`w-6 h-6 ${a.text}`} />
                </div>
                <h2 className="text-lg font-semibold text-slate-100">{section.name}</h2>
                <p className="text-sm text-slate-400 mt-1">{section.description}</p>
                <p className="text-[11px] text-slate-500 mt-2">{section.sourceDoc}</p>
                <div className="flex items-center gap-4 mt-4 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" /> {section.chapters.length} capítulos
                  </span>
                  <span>{total} aulas</span>
                </div>
                <span className={`inline-flex items-center gap-1 mt-4 text-xs font-medium ${a.text}`}>
                  Abrir seção <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-4">
              <Link
                to="/progresso-avionicos"
                className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-300 transition-colors"
              >
                <BarChart3 className="w-3.5 h-3.5" /> Progresso detalhado
              </Link>
            </div>
            <button
              onClick={() => { setActiveSectionId(null); setOpenChapters({}); }}
              className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-amber-300"
            >
              <ArrowLeft className="w-4 h-4" /> Todas as seções
            </button>
            <span className="text-slate-600">·</span>
            <span className="text-sm text-slate-300">{activeSection.name}</span>
          </div>

          <div className="space-y-3">
            {activeSection.chapters.map((chapter) => {
              const isOpen = openChapters[chapter.id];
              return (
                <div key={chapter.id} className="bg-[#1A1D25] rounded-2xl border border-slate-700/60 overflow-hidden">
                  <button
                    onClick={() => toggleChapter(chapter.id)}
                    className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="shrink-0 w-8 h-8 rounded-lg bg-slate-700/40 text-slate-300 text-xs font-bold flex items-center justify-center">
                        {chapter.order}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-100 truncate">{chapter.title}</p>
                        <p className="text-[11px] text-slate-500">{chapter.lessons.length} aulas</p>
                      </div>
                    </div>
                    {isOpen
                      ? <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                      : <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />}
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-700/60 divide-y divide-slate-700/40">
                      {chapter.lessons.map((lesson) => {
                        const lessonDocs = docsByLesson[lesson.id] || [];
                        const isUploading = uploading === lesson.id;
                        return (
                         <div key={lesson.id} className="px-5 py-3">
                          <div className="flex items-start justify-between gap-3">
                            <Link
                              to={`/academy/avionicos/${activeSection.id}/${lesson.id}`}
                              className="min-w-0 group"
                            >
                              <p className="text-sm text-slate-200 group-hover:text-amber-300 transition-colors">
                                <span className="text-slate-500 text-xs mr-2">{lesson.order}.</span>
                                {lesson.title}
                              </p>
                              {lesson.objectives?.length > 0 && (
                                <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                                  {lesson.objectives[0]}
                                </p>
                              )}
                            </Link>

                            <div className="shrink-0 flex items-center gap-2">
                              {lessonDocs.length > 0 && (
                                <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-slate-700/40 text-slate-300">
                                  <FileText className="w-2.5 h-2.5" /> {lessonDocs.length}
                                </span>
                              )}
                              <label className="cursor-pointer">
                                <input
                                  type="file"
                                  accept=".pdf,.pptx"
                                  multiple
                                  className="hidden"
                                  onChange={(e) => handleUpload(lesson, Array.from(e.target.files || []))}
                                  disabled={uploading === lesson.id}
                                />
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 border border-slate-700/60 hover:border-amber-500/40 hover:text-amber-300 transition-colors">
                                  {uploading === lesson.id
                                    ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                    : <Upload className="w-3.5 h-3.5" />}
                                  Anexar
                                </span>
                              </label>
                            </div>
                          </div>
                        </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 shadow-xl z-50">
          {toast}
        </div>
      )}
    </div>
  );
}