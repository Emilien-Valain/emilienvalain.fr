/** Lecture prudente d'un champ de formulaire : texte nettoyé et borné. */
export function champ(f: FormData, nom: string, max = 300) {
  const v = f.get(nom);
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}
export const emailValide = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
export const telephoneValide = (t: string) => t.replace(/[\s.\-()]/g, '').match(/^\+?\d{9,15}$/) !== null;
/** Champ piège invisible : un humain le laisse vide. */
export const estRobot = (f: FormData) => champ(f, 'site_web') !== '';
