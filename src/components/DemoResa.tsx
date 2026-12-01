import { useMemo, useState } from 'react';

// Démonstration : gîte fictif, dates prises fictives. Rien n'est enregistré.
const NUIT = 95, MENAGE = 40, MIN_NUITS = 2;
const Fleche = ({ sens }: { sens: 1 | -1 }) => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" style={{ transform: sens < 0 ? 'scaleX(-1)' : undefined }}>
    <path d="M6 3l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const JOURS = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];

const cle = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
const euros = (n: number) => new Intl.NumberFormat('fr-FR').format(n) + ' €';

export default function DemoResa() {
  const premier = useMemo(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth() + 1, 1); }, []);
  const [mois, setMois] = useState(0);
  const [arrivee, setArrivee] = useState<Date | null>(null);
  const [depart, setDepart] = useState<Date | null>(null);
  const [fait, setFait] = useState(false);

  const debut = new Date(premier.getFullYear(), premier.getMonth() + mois, 1);
  const nbJours = new Date(debut.getFullYear(), debut.getMonth() + 1, 0).getDate();
  const decalage = (debut.getDay() + 6) % 7;
  const titre = debut.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });

  // Dates déjà réservées (fictives), stables d'un rendu à l'autre.
  const prises = useMemo(() => {
    const s = new Set<string>();
    for (const [a, b] of [[4, 7], [12, 15], [19, 21]]) for (let j = a; j <= b; j++) s.add(cle(new Date(debut.getFullYear(), debut.getMonth(), j)));
    return s;
  }, [debut.getFullYear(), debut.getMonth()]);

  const nuits = arrivee && depart ? Math.round((+depart - +arrivee) / 86400000) : 0;
  const bloque = (d: Date) => {
    if (!arrivee || depart) return false;
    for (let x = new Date(arrivee); x < d; x.setDate(x.getDate() + 1)) if (prises.has(cle(x))) return true;
    return false;
  };

  const choisir = (d: Date) => {
    setFait(false);
    if (!arrivee || depart || d <= arrivee) { setArrivee(d); setDepart(null); return; }
    if (bloque(d)) { setArrivee(d); setDepart(null); return; }
    setDepart(d);
  };

  const cellules = [];
  for (let i = 0; i < decalage; i++) cellules.push(<span key={`v${i}`} />);
  for (let j = 1; j <= nbJours; j++) {
    const d = new Date(debut.getFullYear(), debut.getMonth(), j);
    const pris = prises.has(cle(d));
    const dans = arrivee && depart && d >= arrivee && d < depart;
    const bord = (arrivee && +d === +arrivee) || (depart && +d === +depart);
    cellules.push(
      <button key={j} type="button" disabled={pris} onClick={() => choisir(d)}
        className={`jour${pris ? ' pris' : ''}${dans ? ' dans' : ''}${bord ? ' bord' : ''}`}
        aria-pressed={!!bord}
        aria-label={`${d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}${pris ? ', déjà réservé' : ''}`}>
        {j}
      </button>,
    );
  }

  const valide = nuits >= MIN_NUITS;

  return (
    <div className="demo">
      <div className="demo-cal">
        <div className="demo-entete">
          <button type="button" onClick={() => setMois((m) => Math.max(0, m - 1))} disabled={mois === 0} aria-label="Mois précédent"><Fleche sens={-1} /></button>
          <strong>{titre}</strong>
          <button type="button" onClick={() => setMois((m) => Math.min(5, m + 1))} aria-label="Mois suivant"><Fleche sens={1} /></button>
        </div>
        <div className="demo-grille">
          {JOURS.map((j) => <span key={j} className="demo-jour-nom">{j}</span>)}
          {cellules}
        </div>
        <p className="demo-aide">{!arrivee ? 'Choisissez une date d’arrivée.' : !depart ? 'Puis une date de départ.' : `${nuits} nuit${nuits > 1 ? 's' : ''}.`}</p>
      </div>
      <div className="demo-recap">
        <p className="demo-nom">Gîte de démonstration <small>· 4 personnes</small></p>
        <dl>
          <div><dt>{nuits || '—'} nuit{nuits > 1 ? 's' : ''} × {euros(NUIT)}</dt><dd>{nuits ? euros(nuits * NUIT) : '—'}</dd></div>
          <div><dt>Ménage</dt><dd>{nuits ? euros(MENAGE) : '—'}</dd></div>
          <div className="total"><dt>Total</dt><dd>{nuits ? euros(nuits * NUIT + MENAGE) : '—'}</dd></div>
          <div><dt>Commission plateforme</dt><dd>0 €</dd></div>
        </dl>
        {nuits > 0 && !valide && <p className="demo-erreur">Séjour de {MIN_NUITS} nuits minimum : choisissez un autre départ.</p>}
        <button type="button" className="demo-payer" disabled={!valide} onClick={() => setFait(true)}>Réserver et payer</button>
        {fait && (
          <p className="demo-ok" role="status">
            C’est ici que votre client paierait par carte, et que vous recevriez l’email de confirmation. Ce module, je peux le construire pour vous.
          </p>
        )}
      </div>
    </div>
  );
}
