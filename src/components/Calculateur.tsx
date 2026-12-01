import { useEffect, useId, useRef, useState } from 'react';

const euros = (n: number) => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(Math.round(n)) + ' €';
const PRIX_OUTIL = 1500;
const MAINTENANCE_3_ANS = 30 * 36;

/** Combien Booking/Airbnb coûtent par an, et en combien de réservations directes l'outil est remboursé. */
export default function Calculateur() {
  const id = useId();
  const [resas, setResas] = useState(25);
  const [panier, setPanier] = useState(666);
  const [taux, setTaux] = useState(17);

  // Mesure : un seul événement par visite, au premier réglage.
  const touche = useRef(false);
  useEffect(() => {
    if (touche.current) return;
    if (resas !== 25 || panier !== 666 || taux !== 17) { touche.current = true; (window as any).mesure?.('calculateur_utilise'); }
  }, [resas, panier, taux]);

  const parResa = (panier * taux) / 100;
  const parAn = resas * parResa;
  const sur3ans = parAn * 3;
  const remboursement = parResa > 0 ? Math.ceil(PRIX_OUTIL / parResa) : Infinity;
  const gain3ans = sur3ans - PRIX_OUTIL - MAINTENANCE_3_ANS;

  // Une parcelle par réservation de l'année : les premières remboursent l'outil, les suivantes restent chez vous.
  const parcelles = Array.from({ length: Math.min(resas, 80) }, (_, i) => i < remboursement);

  return (
    <div className="calc">
      <form className="calc-champs" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor={`${id}-r`}>
          <span>Réservations par an via les plateformes</span>
          <output>{resas}</output>
        </label>
        <input id={`${id}-r`} type="range" min={1} max={80} value={resas} onChange={(e) => setResas(+e.target.value)} />

        <label htmlFor={`${id}-p`}>
          <span>Montant moyen d’un séjour</span>
          <output>{euros(panier)}</output>
        </label>
        <input id={`${id}-p`} type="range" min={80} max={2000} step={10} value={panier} onChange={(e) => setPanier(+e.target.value)} />

        <label htmlFor={`${id}-t`}>
          <span>Commission de la plateforme</span>
          <output>{taux} %</output>
        </label>
        <input id={`${id}-t`} type="range" min={3} max={25} value={taux} onChange={(e) => setTaux(+e.target.value)} />
        <p className="calc-note">Par défaut : séjour moyen d’un meublé en Vendée Bocage (666 €, 3 nuits) et commission courante de Booking.</p>
      </form>

      <div className="calc-resultat" aria-live="polite">
        <p className="calc-perte">
          <span>Vous reversez chaque année</span>
          <strong>{euros(parAn)}</strong>
          <span>soit {euros(sur3ans)} sur 3 ans.</span>
        </p>
        <div className="calc-champ" role="img"
          aria-label={`${Math.min(remboursement, resas)} réservations remboursent l’outil, ${Math.max(0, resas - remboursement)} restent dans votre poche cette année.`}>
          {parcelles.map((rembourse, i) => <span key={i} className={rembourse ? 'p p-outil' : 'p p-poche'} style={{ transitionDelay: `${i * 12}ms` }} />)}
        </div>
        <ul className="calc-legende">
          <li><span className="p p-outil" aria-hidden="true" /> {Number.isFinite(remboursement) ? `${remboursement} réservations directes remboursent un outil à 1 500 €` : '—'}</li>
          <li><span className="p p-poche" aria-hidden="true" /> les suivantes, c’est la commission qui reste chez vous</li>
        </ul>
        <p className="calc-bilan">
          {gain3ans > 0
            ? <>Sur 3 ans, maintenance comprise, vous gardez environ <strong>{euros(gain3ans)}</strong>.</>
            : <>Avec si peu de réservations, un outil sur mesure ne se rembourse pas en 3 ans. Parlons-en quand même : il y a peut-être plus simple.</>}
        </p>
        <p className="calc-note">Estimation si toutes ces réservations passaient en direct. En pratique, une partie restera sur les plateformes, qui gardent leur intérêt pour être vu.</p>
      </div>
    </div>
  );
}
