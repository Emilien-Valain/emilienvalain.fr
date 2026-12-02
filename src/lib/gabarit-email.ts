// Gabarit HTML des emails, aux couleurs du site (papier, encre, haie, route).
// Tableaux et styles en ligne : c'est ce que les clients mail (Gmail, Outlook) savent afficher.

const c = { papier: '#f7f7f2', blanc: '#ffffff', sauge: '#eceee5', encre: '#1a1f16', encre2: '#4a5045', haie: '#2f4a2e', route: '#d9692e', ligne: '#dcddd4', eau: '#2c5f9e' };
const police = `'Archivo', 'Helvetica Neue', Helvetica, Arial, sans-serif`;

const echappe = (s: string) => s.replace(/[&<>"']/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[x]!);
const paragraphe = (s: string) => echappe(s).replace(/\n/g, '<br>');

export type Gabarit = {
  /** Petit texte au-dessus du titre, en capitales (ex. « Rendez-vous confirmé »). */
  surtitre: string;
  titre: string;
  /** Paragraphes d'introduction, texte brut. */
  intro?: string[];
  /** Tableau de détails : [libellé, valeur]. Les valeurs vides sont ignorées. */
  details?: [string, string | null | undefined][];
  bouton?: { texte: string; lien: string };
  /** Bloc cité (message laissé par le client). */
  citation?: string;
  /** Paragraphes de fin, texte brut. */
  fin?: string[];
};

export function gabarit({ surtitre, titre, intro = [], details = [], bouton, citation, fin = [] }: Gabarit) {
  const p = (s: string) => `<p style="margin:0 0 16px;font-size:16px;line-height:1.55;color:${c.encre};">${paragraphe(s)}</p>`;
  const lignes = details.filter(([, v]) => v).map(([k, v], i) => `
    <tr>
      <td style="padding:12px 16px 12px 0;${i ? `border-top:1px solid ${c.ligne};` : ''}font-size:14px;color:${c.encre2};white-space:nowrap;vertical-align:top;">${echappe(k)}</td>
      <td style="padding:12px 0;${i ? `border-top:1px solid ${c.ligne};` : ''}font-size:16px;font-weight:700;color:${c.encre};">${paragraphe(v!)}</td>
    </tr>`).join('');

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>${echappe(titre)}</title>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;700;800&display=swap" rel="stylesheet">
</head>
<body style="margin:0;padding:0;background:${c.papier};font-family:${police};color:${c.encre};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${c.papier};">
  <tr><td align="center" style="padding:32px 16px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;">
      <tr><td style="padding:0 0 20px;font-size:13px;font-weight:800;letter-spacing:4px;text-transform:uppercase;color:${c.encre};">Emilien Valain</td></tr>
      <tr><td style="background:${c.blanc};border:1px solid ${c.ligne};border-top:4px solid ${c.route};padding:32px 28px;">
        <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${c.haie};">${echappe(surtitre)}</p>
        <h1 style="margin:0 0 24px;font-size:26px;line-height:1.15;font-weight:800;letter-spacing:-0.5px;color:${c.encre};">${echappe(titre)}</h1>
        ${intro.map(p).join('')}
        ${lignes ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 24px;border-top:1px solid ${c.encre};border-bottom:1px solid ${c.ligne};">${lignes}</table>` : ''}
        ${citation ? `<div style="margin:0 0 24px;padding:14px 16px;background:${c.sauge};border:1px solid ${c.ligne};font-size:15px;line-height:1.55;color:${c.encre};">${paragraphe(citation)}</div>` : ''}
        ${bouton ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 24px;"><tr><td style="background:${c.encre};"><a href="${echappe(bouton.lien)}" style="display:inline-block;padding:14px 24px;font-size:16px;font-weight:700;color:${c.papier};text-decoration:none;">${echappe(bouton.texte)} &rarr;</a></td></tr></table>` : ''}
        ${fin.map(p).join('')}
      </td></tr>
      <tr><td style="padding:20px 0 0;font-size:13px;line-height:1.6;color:${c.encre2};">
        Emilien Valain · développeur indépendant aux Herbiers<br>
        <a href="https://emilienvalain.fr" style="color:${c.eau};">emilienvalain.fr</a> · <a href="mailto:contact@emilienvalain.fr" style="color:${c.eau};">contact@emilienvalain.fr</a>
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}
