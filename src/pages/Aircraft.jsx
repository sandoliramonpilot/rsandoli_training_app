import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { can, getAccessLevel } from "@/lib/accessControl";
import BackToDashboard from "@/components/BackToDashboard";
import { Plus, X, Plane, Trash2, Edit3, Wrench, CheckCircle2, AlertTriangle, Hourglass, XCircle, Scale, ChevronRight } from "lucide-react";
import { useProfile } from "@/lib/ProfileContext";

const STATUS = {
  available: { label: "Disponível", color: "text-emerald-700 bg-emerald-50 border-emerald-200", icon: CheckCircle2 },
  in_maintenance: { label: "Em manutenção", color: "text-amber-700 bg-amber-50 border-amber-200", icon: Wrench },
  grounded: { label: "Em missão externa", color: "text-sky-700 bg-sky-50 border-sky-200", icon: Plane },
};

const APPROVAL = {
  approved: null,
  pending: { label: "Aguardando aprovação", color: "text-amber-700 bg-amber-50 border-amber-200", icon: Hourglass, status: "pending" },
  rejected: { label: "Rejeitada", color: "text-rose-700 bg-rose-50 border-rose-200", icon: XCircle, status: "rejected" },
};

const emptyForm = {
  registration: "",
  callsign: "",
  model: "",
  serial_number: "",
  manufacturer: "",
  operator_name: "",
  year: "",
  total_hours: 0,
  total_mnt_hours: 0,
  color: "",
  status: "available",
  notes: "",
  empty_weight_kg: "",
  empty_cg_m: "",
  empty_weight_date: "",
};

export default function Aircraft() {
  const { user } = useAuth();
  const { profileFilter, profileValue } = useProfile();
  const [aircraft, setAircraft] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const canEdit = can(user, "aeronaves", "editar");
  const canCreate = can(user, "aeronaves", "criar");
  const isAdminGeral = getAccessLevel(user) === "admin_geral";

  const load = async () => setAircraft(await base44.entities.Aircraft.filter(profileFilter).catch(() => []));

  useEffect(() => { load(); }, [profileFilter]);

  const fleetSummary = useMemo(() => {
    const list = aircraft || [];
    return {
      total: list.length,
      available: list.filter((a) => a.status === "available").length,
      maintenance: list.filter((a) => a.status === "in_maintenance").length,
      external: list.filter((a) => a.status === "grounded").length,
    };
  }, [aircraft]);

  const openNew = () => { setEditing(null); setForm(emptyForm); setShowForm(true); };

  const openEdit = (a) => {
    setEditing(a);
    setForm({
      registration: a.registration || "",
      callsign: a.callsign || "",
      model: a.model || "",
      serial_number: a.serial_number || "",
      manufacturer: a.manufacturer || "",
      operator_name: a.operator_name || "",
      year: a.year ?? "",
      total_hours: a.total_hours ?? 0,
      total_mnt_hours: a.total_mnt_hours ?? 0,
      color: a.color || "",
      status: a.status || "available",
      notes: a.notes || "",
      empty_weight_kg: a.empty_weight_kg ?? "",
      empty_cg_m: a.empty_cg_m ?? "",
      empty_weight_date: a.empty_weight_date ?? "",
    });
    setShowForm(true);
  };

  const save = async (e) => {
    e.preventDefault();
    if (!form.registration || !form.model) return;
    setSaving(true);
    const payload = {
      ...form,
      year: form.year === "" ? null : Number(form.year),
      total_hours: Number(form.total_hours) || 0,
      total_mnt_hours: Number(form.total_mnt_hours) || 0,
      empty_weight_kg: form.empty_weight_kg === "" ? null : Number(form.empty_weight_kg),
      empty_cg_m: form.empty_cg_m === "" ? null : Number(form.empty_cg_m),
      empty_weight_date: form.empty_weight_date || null,
    };
    try {
      if (editing) await base44.entities.Aircraft.update(editing.id, payload);
      else await base44.entities.Aircraft.create({ ...payload, aircraftProfile: profileValue, approval_status: "pending" });
      setShowForm(false);
      await load();
    } catch (err) {
      alert(err?.response?.data?.error || err?.data?.error || err.message || "Erro ao salvar aeronave.");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (a) => {
    if (!confirm(`Excluir a aeronave ${a.registration}?`)) return;
    await base44.entities.Aircraft.delete(a.id);
    await load();
  };

  if (!aircraft) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-sky-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-sky-600 font-semibold">Frota</p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mt-1 bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">Aeronaves</h1>
          <p className="text-slate-500 mt-2 text-sm">{aircraft.length} helicóptero(s) cadastrado(s)</p>
        </div>
        <div className="flex items-center gap-2">
          <BackToDashboard />
          {canCreate && (
            <button
              onClick={openNew}
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" /> Nova aeronave
            </button>
          )}
        </div>
      </header>

      {aircraft.length > 0 && (
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-900">Condições atuais da frota</h2>
            <span className="text-xs text-slate-400">{fleetSummary.total} aeronave(s)</span>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
              <div className="flex items-center gap-1.5 mb-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <p className="text-xs font-medium text-emerald-700">Aeronaves disponíveis</p>
              </div>
              <p className="text-2xl font-bold text-emerald-800">{fleetSummary.available}</p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Wrench className="w-3.5 h-3.5 text-amber-600" />
                <p className="text-xs font-medium text-amber-700">Aeronaves em manutenção</p>
              </div>
              <p className="text-2xl font-bold text-amber-800">{fleetSummary.maintenance}</p>
            </div>
            <div className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Plane className="w-3.5 h-3.5 text-sky-600" />
                <p className="text-xs font-medium text-sky-700">Aeronaves em missão externa</p>
              </div>
              <p className="text-2xl font-bold text-sky-800">{fleetSummary.external}</p>
            </div>
          </div>
        </section>
      )}

      {aircraft.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm px-6 py-16 text-center">
          <Plane className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="text-sm text-slate-400">Nenhuma aeronave cadastrada.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {aircraft.map((a) => {
            const st = STATUS[a.status] || STATUS.available;
            const StIcon = st.icon;
            const ap = APPROVAL[a.approval_status] || null;
            const ApIcon = ap?.icon;
            return (
              <div key={a.id} className={`bg-white rounded-2xl border shadow-sm p-5 flex flex-col hover:shadow-md transition-shadow ${ap ? "border-amber-300/60 ring-1 ring-amber-200/40" : "border-slate-200/80"}`}>
                {ap && (
                  isAdminGeral ? (
                    <Link
                      to={`/controle-aprovacoes?area=principal&source=aircraft&status=${ap.status}`}
                      className={`mb-3 inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border ${ap.color} hover:brightness-95 transition-all`}
                      title="Abrir no Controle de Aprovações"
                    >
                      <ApIcon className="w-3.5 h-3.5" />
                      {ap.label}
                      <ChevronRight className="w-3 h-3" />
                    </Link>
                  ) : (
                    <div className={`mb-3 inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border ${ap.color}`}>
                      <ApIcon className="w-3.5 h-3.5" />
                      {ap.label}
                    </div>
                  )
                )}
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="inline-block text-lg font-bold tracking-tight text-black bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1">{a.registration || "—"}</span>
                      {a.callsign && (
                        <span className="inline-block text-sm font-semibold tracking-tight text-black bg-amber-100 border border-amber-300 rounded-lg px-2.5 py-1">{a.callsign}</span>
                      )}
                    </div>
                    <p className="text-sm text-slate-500 mt-2">{a.model || "—"}</p>
                    {a.serial_number && <p className="text-xs text-slate-400 mt-0.5">Série: {a.serial_number}</p>}
                    {a.operator_name && <p className="text-xs text-slate-600 mt-0.5 font-medium">Operador: {a.operator_name}</p>}
                    {a.manufacturer && <p className="text-xs text-slate-400 mt-0.5">{a.manufacturer}{a.year ? ` · ${a.year}` : ""}</p>}
                  </div>
                  <span className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border ${st.color}`}>
                    <StIcon className="w-3.5 h-3.5" />
                    {st.label}
                  </span>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400">Total de horas de voo</p>
                    <p className="font-semibold text-slate-900">{(a.total_hours || 0).toFixed(1)}h</p>
                    {a.total_mnt_hours != null && a.total_mnt_hours > 0 && (
                      <p className="text-[11px] text-slate-400 mt-0.5">MNT: {(a.total_mnt_hours || 0).toFixed(1)}h</p>
                    )}
                    {a.color && <p className="text-[11px] text-slate-400 capitalize">Cor: {a.color}</p>}
                  </div>
                  <div className="flex gap-1">
                    {canEdit && (
                      <>
                        <button onClick={() => openEdit(a)} className="p-2 text-slate-400 hover:text-sky-600 rounded-lg hover:bg-sky-50 transition-colors">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button onClick={() => remove(a)} className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {(a.empty_weight_kg != null || a.empty_cg_m != null) && (
                  <div className="mt-3 pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <Scale className="w-3.5 h-3.5 text-sky-600" />
                      <p className="text-[11px] font-semibold text-slate-600">Peso e Balanceamento</p>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-[11px] text-slate-500">
                      {a.empty_weight_kg != null && (
                        <span>Peso vazio: <strong className="text-slate-700">{a.empty_weight_kg} kg</strong></span>
                      )}
                      {a.empty_cg_m != null && (
                        <span>CG vazio: <strong className="text-slate-700">{a.empty_cg_m} m</strong></span>
                      )}
                      {a.empty_weight_date && (
                        <span>Pesagem: {new Date(a.empty_weight_date).toLocaleDateString("pt-BR")}</span>
                      )}
                    </div>
                  </div>
                )}

                {a.notes && <p className="mt-3 text-xs text-slate-500 bg-slate-50 rounded-lg px-3 py-2">{a.notes}</p>}
              </div>
            );
          })}
        </div>
      )}

      {showForm && (
        <AircraftForm form={form} editing={editing} saving={saving} onField={(k, v) => setForm((p) => ({ ...p, [k]: v }))} onClose={() => setShowForm(false)} onSave={save} />
      )}
    </div>
  );
}

function AircraftForm({ form, editing, saving, onField, onClose, onSave }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/40 backdrop-blur-sm p-0 sm:p-4">
      <div className="bg-white w-full sm:max-w-lg sm:rounded-2xl rounded-t-2xl shadow-2xl max-h-[92vh] overflow-y-auto">
        <div className="sticky top-0 bg-white/95 backdrop-blur px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-semibold text-lg text-slate-900">{editing ? "Editar aeronave" : "Nova aeronave"}</h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={onSave} className="px-6 py-5 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Matrícula *">
              <input required value={form.registration} onChange={(e) => onField("registration", e.target.value.toUpperCase())} className={inputCls} placeholder="PR-ABC" />
            </Field>
            <Field label="Designativo de Chamada">
              <input value={form.callsign} onChange={(e) => onField("callsign", e.target.value)} className={inputCls} placeholder="Ex: Arcanjo 16" />
            </Field>
            <Field label="Modelo *">
              <input required value={form.model} onChange={(e) => onField("model", e.target.value)} className={inputCls} placeholder="Robinson R44" />
            </Field>
            <Field label="Fabricante">
              <input value={form.manufacturer} onChange={(e) => onField("manufacturer", e.target.value)} className={inputCls} placeholder="Robinson" />
            </Field>
            <Field label="Nº de Série">
              <input value={form.serial_number} onChange={(e) => onField("serial_number", e.target.value)} className={inputCls} placeholder="Ex.: 4123" />
            </Field>
            <Field label="Operador">
              <input value={form.operator_name} onChange={(e) => onField("operator_name", e.target.value)} className={inputCls} placeholder="Nome do operador" />
            </Field>
            <Field label="Ano">
              <input type="number" value={form.year} onChange={(e) => onField("year", e.target.value)} className={inputCls} placeholder="2020" />
            </Field>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Total de horas de voo">
                <input type="number" step="0.1" min="0" value={form.total_hours} onChange={(e) => onField("total_hours", e.target.value)} className={inputCls} />
              </Field>
              <Field label="Total de horas MNT">
                <input type="number" step="0.1" min="0" value={form.total_mnt_hours} onChange={(e) => onField("total_mnt_hours", e.target.value)} className={inputCls} placeholder="Manutenção" />
              </Field>
            </div>
            <p className="text-[11px] text-slate-500 sm:col-span-2">Os totais são atualizados automaticamente a partir dos horímetros do Diário de Bordo.</p>
            <Field label="Cor">
              <input value={form.color} onChange={(e) => onField("color", e.target.value)} className={inputCls} placeholder="Ex: Branca e vermelha" />
            </Field>
            <Field label="Status">
              <select value={form.status} onChange={(e) => onField("status", e.target.value)} className={inputCls}>
                <option value="available">Disponível</option>
                <option value="in_maintenance">Em manutenção</option>
                <option value="grounded">Em missão externa</option>
              </select>
            </Field>
          </div>

          <div className="p-4 rounded-lg bg-sky-50 border border-sky-200 space-y-3">
            <div className="flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-sky-700" />
              <p className="text-xs font-semibold text-sky-900">Peso e Balanceamento</p>
            </div>
            <p className="text-[11px] text-slate-600">
              Valores da ficha de pesagem da aeronave. Carregados automaticamente no cálculo de Peso e Balanceamento.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Peso vazio equipado (kg)">
                <input type="number" step="0.1" min="0" value={form.empty_weight_kg} onChange={(e) => onField("empty_weight_kg", e.target.value)} className={inputCls} placeholder="Ex.: 1200" />
              </Field>
              <Field label="CG vazio (m)">
                <input type="number" step="0.001" min="0" value={form.empty_cg_m} onChange={(e) => onField("empty_cg_m", e.target.value)} className={inputCls} placeholder="Ex.: 3.560" />
              </Field>
            </div>
            <Field label="Data da pesagem">
              <input type="date" value={form.empty_weight_date} onChange={(e) => onField("empty_weight_date", e.target.value)} className={inputCls} />
            </Field>
          </div>

          <Field label="Observações">
            <textarea value={form.notes} onChange={(e) => onField("notes", e.target.value)} rows={3} className={inputCls} placeholder="Notas sobre a aeronave" />
          </Field>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors">Cancelar</button>
            <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-lg text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-50 transition-colors">
              {saving ? "Salvando…" : "Salvar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const inputCls = "w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-slate-600 mb-1.5">{label}</span>
      {children}
    </label>
  );
}