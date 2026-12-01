import postgres from 'postgres';
import schema from '../../db/schema.sql?raw';

// Une seule connexion partagée par le processus Node.
const sql = postgres(process.env.DATABASE_URL ?? import.meta.env.DATABASE_URL ?? '', { max: 5, idle_timeout: 30, onnotice: () => {} });

let pret: Promise<unknown> | null = null;
/** Applique le schéma une fois par démarrage (requêtes idempotentes). */
export function db() {
  pret ??= sql.unsafe(schema);
  return pret.then(() => sql);
}

/** Créneaux déjà réservés à partir de maintenant, au format ISO. */
export async function creneauxPris(): Promise<Set<string>> {
  try {
    const s = await db();
    const rows = await s<{ debut: Date }[]>`select debut from rendez_vous where annule_le is null and debut > now()`;
    return new Set(rows.map((r) => r.debut.toISOString()));
  } catch (e) {
    console.error('[db] lecture des créneaux impossible', e);
    return new Set();
  }
}
