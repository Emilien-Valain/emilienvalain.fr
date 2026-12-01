// Règles de disponibilité pour l'appel découverte (30 min), heure de Paris.
// Samedi 9:00–12:00, du lundi au vendredi 18:15–20:00, au moins 24 h à l'avance.
export type Creneau = { debut: Date; libelle: string; iso: string };

const PLAGES: Record<number, [string, string][]> = {
  1: [['18:15', '20:00']], 2: [['18:15', '20:00']], 3: [['18:15', '20:00']], 4: [['18:15', '20:00']], 5: [['18:15', '20:00']],
  6: [['09:00', '12:00']],
};

const fmt = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

/** Décalage Paris/UTC (en minutes) pour une date donnée. */
function decalageParis(d: Date) {
  const p = new Date(d.toLocaleString('en-US', { timeZone: 'Europe/Paris' }));
  const u = new Date(d.toLocaleString('en-US', { timeZone: 'UTC' }));
  return (p.getTime() - u.getTime()) / 60000;
}

export function prochainsCreneaux(n: number, maintenant = new Date(), pris: Set<string> = new Set(), unParJour = false): Creneau[] {
  const out: Creneau[] = [];
  const limite = maintenant.getTime() + 24 * 3600 * 1000;
  for (let j = 0; j < 21 && out.length < n; j++) {
    const jour = new Date(maintenant.getTime() + j * 86400000);
    const [a, m, d] = jour.toLocaleDateString('en-CA', { timeZone: 'Europe/Paris' }).split('-').map(Number);
    const dow = new Date(Date.UTC(a, m - 1, d)).getUTCDay();
    let trouve = false;
    for (const [de, a2] of PLAGES[dow] ?? []) {
      if (unParJour && trouve) break;
      const [h1, m1] = de.split(':').map(Number), [h2, m2] = a2.split(':').map(Number);
      for (let t = h1 * 60 + m1; t + 30 <= h2 * 60 + m2 && out.length < n && !(unParJour && trouve); t += 30) {
        const naif = new Date(Date.UTC(a, m - 1, d, Math.floor(t / 60), t % 60));
        const debut = new Date(naif.getTime() - decalageParis(naif) * 60000);
        const iso = debut.toISOString();
        if (debut.getTime() < limite || pris.has(iso)) continue;
        out.push({ debut, iso, libelle: fmt.format(debut).replace(/\./g, '') });
        trouve = true;
      }
    }
  }
  return out;
}
