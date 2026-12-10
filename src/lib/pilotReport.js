import { base44 } from "@/api/base44Client";
import { safeParse, generateTrigrama, ROLE_LABELS } from "@/lib/pilotUtils";

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const fmt = (d) => {
  if (!d) return "—";
  const dt = new Date(d);
  return isNaN(dt) ? String(d) : dt.toLocaleDateString("pt-BR");
};

async function fetchAll(entity, limit) {
  const res = await entity.list({ limit }).catch(() => []);
  return res?.items || res || [];
}

// Gera a relação consolidada de TODOS os pilotos (AW119 e H125) em PDF,
// com trigrama, CANAC, habilitações e vencimentos, CMA e vencimento,
// treinamentos (cursos do cadastro e conclusões da Academy) e validade.
export async function openPilotReportPDF() {
  const [pilotsRaw, licenses, completions] = await Promise.all([
    fetchAll(base44.entities.Pilot, 1000),
    fetchAll(base44.entities.PilotLicense, 3000),
    fetchAll(base44.entities.TrainingCompletion, 5000),
  ]);

  // Consolida os perfis sem duplicar o mesmo piloto (AW119 + H125).
  const seen = new Set();
  const pilots = [];
  for (const p of pilotsRaw) {
    const key = p.user_id || p.cpf || (p.full_name || "").toLowerCase().trim();
    if (key && seen.has(key)) continue;
    if (key) seen.add(key);
    pilots.push(p);
  }
  pilots.sort((a, b) => (a.full_name || "").localeCompare(b.full_name || ""));

  const licByPilot = {};
  licenses.forEach((l) => { if (l.pilot_id) (licByPilot[l.pilot_id] ||= []).push(l); });
  const compByPilot = {};
  completions.forEach((c) => { if (c.pilot_id) (compByPilot[c.pilot_id] ||= []).push(c); });

  const listHtml = (items, render) =>
    items.length ? `<ul>${items.map(render).join("")}</ul>` : `<span class="muted">—</span>`;

  const bodyRows = pilots.map((p) => {
    const tri = p.trigrama || generateTrigrama(p.full_name);
    const canac = p.anac_code || p.registration || "—";
    const role = ROLE_LABELS[p.role] || p.role || "—";
    const base = p.base || "—";

    let habs = (licByPilot[p.id] || []).map((l) => ({
      label: l.license_type_label || l.type_label || l.license_type || "Habilitação",
      expiry: l.expiry_date,
    }));
    if (habs.length === 0) {
      habs = safeParse(p.licenses, []).map((l) => ({ label: l.typeLabel || l.type || "Habilitação", expiry: l.expiry }));
    }

    const cma = safeParse(p.cma, null);

    const courses = safeParse(p.certificates, []).map((c) => ({
      label: c.typeLabel || c.type || "Curso",
      expiry: c.expiry || c.conclusion || c.issue,
      kind: "Curso",
    }));
    const academy = (compByPilot[p.id] || [])
      .filter((c) => c.status === "completed")
      .map((c) => ({ label: c.training_title || "Treinamento", expiry: c.completed_at, kind: "Academy" }));

    const habHtml = listHtml(habs, (h) => `<li>${esc(h.label)} — venc. ${esc(fmt(h.expiry))}</li>`);
    const cmaHtml =
      cma && (cma.expiry || cma.classe || cma.number)
        ? `${cma.classe ? esc(cma.classe) : "CMA"}${cma.expiry ? ` — venc. ${esc(fmt(cma.expiry))}` : ""}`
        : `<span class="muted">Não cadastrado</span>`;
    const trHtml = listHtml(
      [...courses, ...academy],
      (t) => `<li>${esc(t.label)} <span class="muted">(${esc(t.kind)})</span>${t.expiry ? ` — ${esc(fmt(t.expiry))}` : ""}</li>`
    );

    return `<tr>
      <td><strong>${esc(p.full_name)}</strong><br><span class="tri">${esc(tri)}</span><br><span class="muted">${esc(role)} · ${esc(base)}</span></td>
      <td>${esc(canac)}</td>
      <td>${habHtml}</td>
      <td>${cmaHtml}</td>
      <td>${trHtml}</td>
    </tr>`;
  }).join("");

  const win = window.open("", "_blank");
  if (!win) { alert("Permita pop-ups para gerar o PDF."); return; }

  win.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Relação de Pilotos</title>
    <style>
      @page { size: A4 landscape; margin: 12mm; }
      * { box-sizing: border-box; }
      body { font-family: Arial, Helvetica, sans-serif; color: #111; margin: 0; }
      h1 { font-size: 18px; margin: 0 0 2px; }
      .sub { font-size: 11px; color: #555; margin-bottom: 12px; }
      table { width: 100%; border-collapse: collapse; font-size: 10px; }
      th { background: #f1c40f; color: #000; text-align: left; padding: 5px 6px; border: 1px solid #999; }
      td { padding: 5px 6px; border: 1px solid #bbb; vertical-align: top; }
      tr { page-break-inside: avoid; }
      ul { margin: 0; padding-left: 14px; }
      li { margin: 1px 0; }
      .tri { font-weight: bold; letter-spacing: 1px; color: #b8860b; }
      .muted { color: #666; }
      thead { display: table-header-group; }
    </style></head><body>
    <h1>Relação de Pilotos</h1>
    <div class="sub">Perfis AW119 e H125 · ${pilots.length} piloto(s) · Gerado em ${new Date().toLocaleString("pt-BR")}</div>
    <table>
      <thead><tr>
        <th style="width:20%">Piloto</th>
        <th style="width:10%">CANAC</th>
        <th style="width:24%">Habilitações e vencimentos</th>
        <th style="width:14%">CMA e vencimento</th>
        <th style="width:32%">Treinamentos e validade</th>
      </tr></thead>
      <tbody>${bodyRows}</tbody>
    </table>
    </body></html>`);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 300);
}