// Progresso de estudo das aulas de Aviônicos — AW119
// Fonte de verdade: entidade AvionicsProgress (Base44).
// Cache local em localStorage para resposta instantânea e uso offline.

import { useCallback, useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { AW119_AVIONICS_SECTIONS } from "@/lib/aw119AvionicsData";

const STORAGE_KEY = "aw119_avionics_progress_v1";
const EVENT = "aw119-avionics-progress";

// ---------- cache local ----------

function readCache() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeCache(map) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {}
  window.dispatchEvent(new CustomEvent(EVENT));
}

// ---------- resolução de metadados ----------

function resolveMeta(lessonId) {
  for (const section of AW119_AVIONICS_SECTIONS) {
    for (const chapter of section.chapters) {
      if (chapter.lessons.some((l) => l.id === lessonId)) {
        return { section_id: section.id, chapter_id: chapter.id };
      }
    }
  }
  return { section_id: null, chapter_id: null };
}

// ---------- backend ----------

async function fetchRemote() {
  const rows = await base44.entities.AvionicsProgress
    .list("-studied_at", 500)
    .catch(() => []);
  const map = {};
  for (const r of rows || []) {
    if (r.studied && r.lesson_id) {
      map[r.lesson_id] = { studied_at: r.studied_at || null };
    }
  }
  return map;
}

async function findRemoteRow(lessonId) {
  const res = await base44.entities.AvionicsProgress
    .filter({ lesson_id: lessonId })
    .catch(() => []);
  const list = Array.isArray(res) ? res : res?.items || [];
  return list[0] || null;
}

async function pushLesson(lessonId, studied) {
  const row = await findRemoteRow(lessonId);

  if (studied) {
    const meta = resolveMeta(lessonId);
    const payload = {
      lesson_id: lessonId,
      section_id: meta.section_id,
      chapter_id: meta.chapter_id,
      studied: true,
      studied_at: new Date().toISOString(),
    };
    if (row) await base44.entities.AvionicsProgress.update(row.id, payload);
    else await base44.entities.AvionicsProgress.create(payload);
  } else if (row) {
    await base44.entities.AvionicsProgress.delete(row.id);
  }
}

// ---------- API pública ----------

export async function markLessonStudied(lessonId, studied = true) {
  const map = readCache();
  if (studied) map[lessonId] = { studied_at: new Date().toISOString() };
  else delete map[lessonId];
  writeCache(map);

  try {
    await pushLesson(lessonId, studied);
  } catch {
    // Falha de rede: o cache local mantém o estado e o próximo refresh sincroniza.
  }
  return map;
}

export async function resetSectionProgress(section) {
  const map = readCache();
  const ids = [];
  for (const chapter of section.chapters) {
    for (const lesson of chapter.lessons) ids.push(lesson.id);
  }
  for (const id of ids) delete map[id];
  writeCache(map);

  try {
    const res = await base44.entities.AvionicsProgress
      .filter({ section_id: section.id })
      .catch(() => []);
    const list = Array.isArray(res) ? res : res?.items || [];
    for (const r of list) {
      await base44.entities.AvionicsProgress.delete(r.id).catch(() => {});
    }
  } catch {}

  return map;
}

export function useAvionicsProgress() {
  const [studiedMap, setStudiedMap] = useState(() => readCache());
  const [syncing, setSyncing] = useState(false);

  const refresh = useCallback(async () => {
    setSyncing(true);
    try {
      const remote = await fetchRemote();
      // O remoto prevalece; o cache cobre registros feitos offline ainda não enviados.
      const merged = { ...readCache(), ...remote };
      writeCache(merged);
      setStudiedMap(merged);
    } finally {
      setSyncing(false);
    }
  }, []);

  useEffect(() => {
    refresh();
    const handler = () => setStudiedMap(readCache());
    window.addEventListener(EVENT, handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener(EVENT, handler);
      window.removeEventListener("storage", handler);
    };
  }, [refresh]);

  const isStudied = useCallback(
    (lessonId) => !!studiedMap[lessonId],
    [studiedMap]
  );

  const mark = useCallback(async (lessonId, studied = true) => {
    const next = await markLessonStudied(lessonId, studied);
    setStudiedMap({ ...next });
  }, []);

  const sectionProgress = useCallback(
    (section) => {
      let total = 0;
      let done = 0;
      for (const chapter of section.chapters) {
        for (const lesson of chapter.lessons) {
          total += 1;
          if (studiedMap[lesson.id]) done += 1;
        }
      }
      return { total, done, percent: total ? Math.round((done / total) * 100) : 0 };
    },
    [studiedMap]
  );

  const chapterProgress = useCallback(
    (chapter) => {
      let done = 0;
      for (const lesson of chapter.lessons) {
        if (studiedMap[lesson.id]) done += 1;
      }
      const total = chapter.lessons.length;
      return { total, done, percent: total ? Math.round((done / total) * 100) : 0 };
    },
    [studiedMap]
  );

  return {
    studiedMap,
    syncing,
    refresh,
    isStudied,
    mark,
    sectionProgress,
    chapterProgress,
  };
}
