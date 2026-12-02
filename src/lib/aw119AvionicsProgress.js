import { useCallback, useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { AW119_AVIONICS_SECTIONS } from "@/lib/aw119AvionicsData";

const STORAGE_KEY = "aw119_avionics_progress_v1";
const EVENT = "aw119-avionics-progress";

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

function resolveMeta(lessonId) {
  for (const section of AW119_AVIONICS_SECTIONS) {
    for (const chapter of section.chapters) {
      if (chapter.lessons.some((lesson) => lesson.id === lessonId)) {
        return { section_id: section.id, chapter_id: chapter.id };
      }
    }
  }
  return { section_id: null, chapter_id: null };
}

async function fetchRemote() {
  const result = await base44.entities.AvionicsProgress.list("-studied_at", 500).catch(() => []);
  const rows = Array.isArray(result) ? result : result?.items || [];
  return rows.reduce((map, row) => {
    if (row.studied && row.lesson_id) map[row.lesson_id] = { studied_at: row.studied_at || null };
    return map;
  }, {});
}

async function findRemoteRow(lessonId) {
  const result = await base44.entities.AvionicsProgress.filter({ lesson_id: lessonId }).catch(() => []);
  const rows = Array.isArray(result) ? result : result?.items || [];
  return rows[0] || null;
}

async function pushLesson(lessonId, studied) {
  const row = await findRemoteRow(lessonId);
  if (studied) {
    const meta = resolveMeta(lessonId);
    const payload = { lesson_id: lessonId, section_id: meta.section_id, chapter_id: meta.chapter_id, studied: true, studied_at: new Date().toISOString() };
    if (row) await base44.entities.AvionicsProgress.update(row.id, payload);
    else await base44.entities.AvionicsProgress.create(payload);
  } else if (row) {
    await base44.entities.AvionicsProgress.delete(row.id);
  }
}

export async function markLessonStudied(lessonId, studied = true) {
  const map = readCache();
  if (studied) map[lessonId] = { studied_at: new Date().toISOString() };
  else delete map[lessonId];
  writeCache(map);
  try {
    await pushLesson(lessonId, studied);
  } catch {}
  return map;
}

export function useAvionicsProgress() {
  const [studiedMap, setStudiedMap] = useState(() => readCache());
  const [syncing, setSyncing] = useState(false);

  const refresh = useCallback(async () => {
    setSyncing(true);
    try {
      const merged = { ...readCache(), ...(await fetchRemote()) };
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

  const sectionProgress = useCallback((section) => {
    const ids = section.chapters.flatMap((chapter) => chapter.lessons.map((lesson) => lesson.id));
    const done = ids.filter((id) => studiedMap[id]).length;
    return { total: ids.length, done, percent: ids.length ? Math.round((done / ids.length) * 100) : 0 };
  }, [studiedMap]);

  return {
    studiedMap,
    syncing,
    refresh,
    isStudied: (lessonId) => Boolean(studiedMap[lessonId]),
    mark: async (lessonId, studied = true) => setStudiedMap({ ...(await markLessonStudied(lessonId, studied)) }),
    sectionProgress,
    chapterProgress: (chapter) => {
      const done = chapter.lessons.filter((lesson) => studiedMap[lesson.id]).length;
      return { total: chapter.lessons.length, done, percent: chapter.lessons.length ? Math.round((done / chapter.lessons.length) * 100) : 0 };
    },
  };
}