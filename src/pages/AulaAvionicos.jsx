import React, { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { useProfile } from "@/lib/ProfileContext";
import BackToDashboard from "@/components/BackToDashboard";
import PdfViewer from "@/components/library/PdfViewer";
import { findLesson } from "@/lib/aw119AvionicsData";
import {
  ArrowLeft, ChevronLeft, ChevronRight, Target, FileText,
  Upload, Loader2, BookOpen, AlertTriangle, X,
} from "lucide-react";

export default function AulaAvionicos() {
  const { sectionId, lessonId } = useParams();
  const { profileValue } = useProfile();

  const [docs, setDocs] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [viewer, setViewer] = useState(null);
  const [loadingPdf, setLoadingPdf] = useState(null);
  const [toast, setToast] = useState(null);

  const found = useMemo(() => findLesson(sectionId, lessonId), [sectionId, lessonId]);
  const isAW119 = profileValue === "AW119";

  const loadDocs = async () => {
    const list = await base44.entities.TrainingDocument
      .filter({ chapter: lessonId })
      .catch(() => []);
    setDocs(list || []);
  };

  useEffect(() => {
    if (isAW119 && lessonId) loadDocs();
  }, [isAW119, lessonId]);

  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const openDoc = async (doc) => {
    if (!doc.file_uri) return;
    if ((doc.file_name || "").toLowerCase().endsWith(".pptx")) {
      flash("Material PPTX disponível apenas na Biblioteca.");
      return;
    }
    setLoadingPdf(doc.id);
    try {
      const { signed_url } = await base44.integrations.Core.CreateFileSignedUrl({
        file_uri: doc.file_uri,
      });
      setViewer({ doc, url: signed_url });
    } catch (err) {
      flash("Não foi possível abrir o documento.");
    } finally {
      setLoadingPdf(null);
    }
  };

  const handleUpload = async (files) => {
    if (!files?.length) return;
    setUploading(true);
    try {
      for (const file of files) {
        const { file_url } = await base44.integrations.Core.UploadFile({ file });
        await base44.entities.TrainingDocument.create({
          title: `${found.lesson.title} — ${file.name}`,
          discipline: sectionId,
          chapter: lessonId,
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
      setUploading(false);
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

  if (!found) {
    return (
      <div className="space-y-4">
        <Link to="/academy/avionicos" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-amber-300">
          <ArrowLeft className="w-4 h-4" /> Voltar aos aviônicos
        </Link>
        <div className="bg-[#1A1D25] rounded-2xl border border-slate-700/60 px-6 py-16 text-center">
          <AlertTriangle className="w-10 h-10 text-amber-500/60 mx-auto mb-3" />
          <p className="text-sm text-slate-400">Aula não encontrada.</p>
        </div>
      </div>
    );
  }

  const { section, lesson, chapter, prev, next, position, total } = found;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <Link to="/academy/avionicos" className="inline-flex items-center gap-2 text-slate-400 hover:text-amber-300">
          <ArrowLeft className="w-4 h-4" /> Aviônicos
        </Link>
        <span className="text-slate-600">/</span>
        <span className="text-slate-400">{section.name}</span>
        <span className="text-slate-600">/</span>
        <span className="text-slate-300 truncate">{chapter?.title}</span>
      </div>

      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-widest text-amber-500 font-semibold">
            {section.shortName} · Capítulo {chapter?.order} · Aula {lesson.order}
          </p>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight mt-1 text-slate-100">
            {lesson.title}
          </h1>
          <p className="text-slate-500 mt-2 text-sm">
            Aula {position} de {total} · {section.sourceDoc}
          </p>
        </div>
        <BackToDashboard />
      </header>

      {/* Objetivos de aprendizagem */}
      <section className="bg-[#1A1D25] rounded-2xl border border-slate-700/60 p-5">
        <div className="flex items-center gap-2 mb-3">
          <Target className="w-4 h-4 text-amber-400" />
          <h2 className="text-sm font-semibold text-slate-100">Objetivos de aprendizagem</h2>
        </div>
        <ul className="space-y-2">
          {lesson.objectives.map((obj, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500/70 shrink-0 mt-2" />
              {obj}
            </li>
          ))}
        </ul>
      </section>

      {/* Materiais da aula */}
      <section className="bg-[#1A1D25] rounded-2xl border border-slate-700/60 p-5">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-400" />
            <h2 className="text-sm font-semibold text-slate-100">Material da aula</h2>
          </div>
          <label className="cursor-pointer">
            <input
              type="file"
              accept=".pdf,.pptx"
              multiple
              className="hidden"
              onChange={(e) => handleUpload(Array.from(e.target.files || []))}
              disabled={uploading}
            />
            <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-amber-500/15 text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 transition-colors">
              {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
              Anexar
            </span>
          </label>
        </div>

        {!docs ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-5 h-5 animate-spin text-amber-500" />
          </div>
        ) : docs.length === 0 ? (
          <p className="text-sm text-slate-500">
            Nenhum material anexado a esta aula. Use o botão Anexar para enviar o PDF.
          </p>
        ) : (
          <div className="space-y-2">
            {docs.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg bg-[#12141A] border border-slate-700/60"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm text-slate-200 truncate">{doc.file_name || doc.title}</p>
                    <p className="text-[11px] text-slate-500">
                      {doc.approval_status === "approved" ? "Aprovado" :
                       doc.approval_status === "pending_review" ? "Aguardando aprovação" :
                       doc.approval_status === "rejected" ? "Reprovado" : "Sem status"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => openDoc(doc)}
                  disabled={loadingPdf === doc.id}
                  className="shrink-0 inline-flex items-center gap-1.5 text-xs font-medium text-amber-400 hover:text-amber-300 disabled:opacity-40"
                >
                  {loadingPdf === doc.id
                    ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    : <BookOpen className="w-3.5 h-3.5" />}
                  Abrir
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Navegação entre aulas */}
      <div className="flex items-center justify-between gap-3">
        {prev ? (
          <Link
            to={`/academy/avionicos/${sectionId}/${prev.id}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm border border-slate-700/60 text-slate-300 hover:border-amber-500/40 hover:text-amber-300 transition-colors min-w-0"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span className="truncate">{prev.title}</span>
          </Link>
        ) : <span />}

        {next ? (
          <Link
            to={`/academy/avionicos/${sectionId}/${next.id}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm border border-slate-700/60 text-slate-300 hover:border-amber-500/40 hover:text-amber-300 transition-colors min-w-0 text-right"
          >
            <span className="truncate">{next.title}</span>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </Link>
        ) : <span />}
      </div>

      {viewer && (
        <PdfViewer doc={viewer.doc} url={viewer.url} onClose={() => setViewer(null)} />
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 shadow-xl z-50">
          {toast}
        </div>
      )}
    </div>
  );
}
