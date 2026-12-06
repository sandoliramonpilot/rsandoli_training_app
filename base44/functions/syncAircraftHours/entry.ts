import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const { aircraft_ids } = await req.json().catch(() => ({}));
    if (!Array.isArray(aircraft_ids) || aircraft_ids.length === 0) {
      return Response.json({ error: 'aircraft_ids é obrigatório' }, { status: 400 });
    }
    const ids = [...new Set(aircraft_ids.filter(Boolean))].slice(0, 50);

    const results = await Promise.allSettled(
      ids.map(async (aircraftId) => {
        const ac = await base44.asServiceRole.entities.Aircraft
          .get(aircraftId)
          .catch((e) => (e.status === 404 ? null : Promise.reject(e)));
        if (!ac) return null;

        const items = await fetchEligible(base44, aircraftId);
        let sumVoo = 0;
        let sumMnt = 0;
        for (const f of items) {
          const vi = Number(f.flight_hour_initial);
          const vf = Number(f.flight_hour_final);
          if (Number.isFinite(vi) && Number.isFinite(vf) && vf >= vi) sumVoo += vf - vi;
          const mi = Number(f.engine_hour_initial);
          const mf = Number(f.engine_hour_final);
          if (Number.isFinite(mi) && Number.isFinite(mf) && mf >= mi) sumMnt += mf - mi;
        }

        let baselineVoo = ac.baseline_total_hours;
        let baselineMnt = ac.baseline_total_mnt_hours;
        const setBaseline = baselineVoo == null || baselineMnt == null;
        if (baselineVoo == null) baselineVoo = ac.total_hours ?? 0;
        if (baselineMnt == null) baselineMnt = ac.total_mnt_hours ?? 0;

        const totalVoo = Math.round((baselineVoo + sumVoo) * 100) / 100;
        const totalMnt = Math.round((baselineMnt + sumMnt) * 100) / 100;

        const update = { total_hours: totalVoo, total_mnt_hours: totalMnt };
        if (setBaseline) {
          update.baseline_total_hours = baselineVoo;
          update.baseline_total_mnt_hours = baselineMnt;
        }
        await base44.asServiceRole.entities.Aircraft.update(aircraftId, update);
        return { aircraftId, total_hours: totalVoo, total_mnt_hours: totalMnt };
      })
    );

    const updated = results
      .filter((r) => r.status === 'fulfilled' && r.value)
      .map((r) => r.value);
    return Response.json({ updated });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

async function fetchEligible(base44, aircraftId) {
  let items = [];
  let cursor;
  do {
    const opts = { sort: '-created_date', limit: 1000 };
    if (cursor) opts.cursor = cursor;
    const page = await base44.asServiceRole.entities.FlightLog.filter(
      { aircraft_id: aircraftId, hours_eligible: true },
      opts
    );
    items = items.concat(page.items || []);
    cursor = page.has_more ? page.next_cursor : undefined;
  } while (cursor);
  return items;
}