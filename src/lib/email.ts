import nodemailer from 'nodemailer';

// process.env d'abord : les secrets sont lus à l'exécution, jamais figés dans le build.
const env = (k: string) => process.env[k] ?? (import.meta.env[k] as string | undefined);

const transport = env('SMTP_HOST')
  ? nodemailer.createTransport({
      host: env('SMTP_HOST'), port: Number(env('SMTP_PORT') ?? 465), secure: Number(env('SMTP_PORT') ?? 465) === 465,
      auth: { user: env('SMTP_USER'), pass: env('SMTP_PASS') },
    })
  : null;

type Mail = { a: string; sujet: string; texte: string; html?: string; ics?: string; repondreA?: string };

/** Envoie un email, ou l'écrit dans la console quand aucun SMTP n'est configuré (développement). */
export async function envoyer({ a, sujet, texte, html, ics, repondreA }: Mail) {
  const from = env('EMAIL_FROM') ?? 'Emilien Valain <contact@emilienvalain.fr>';
  if (!transport) { console.info(`[email] à ${a} · ${sujet}\n${texte}${ics ? '\n[pièce jointe rendez-vous.ics]' : ''}`); return; }
  await transport.sendMail({
    from, to: a, subject: sujet, text: texte, html, replyTo: repondreA,
    icalEvent: ics ? { method: 'REQUEST', filename: 'rendez-vous.ics', content: ics } : undefined,
  });
}

export const admin = () => env('EMAIL_ADMIN') ?? 'contact@emilienvalain.fr';
export const siteUrl = () => env('SITE_URL') ?? 'https://emilienvalain.fr';

const ics8601 = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const echappe = (s: string) => s.replace(/[\;,]/g, (c) => '\\' + c).replace(/\n/g, '\\n');

/** Invitation calendrier (.ics) pour l'appel de 30 min. */
export function invitation({ id, debut, titre, description, lieu, email }: { id: number; debut: Date; titre: string; description: string; lieu: string; email: string }) {
  const fin = new Date(debut.getTime() + 30 * 60000);
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//emilienvalain.fr//rdv//FR', 'METHOD:REQUEST', 'BEGIN:VEVENT',
    `UID:rdv-${id}@emilienvalain.fr`, `DTSTAMP:${ics8601(new Date())}`, `DTSTART:${ics8601(debut)}`, `DTEND:${ics8601(fin)}`,
    `SUMMARY:${echappe(titre)}`, `DESCRIPTION:${echappe(description)}`, `LOCATION:${echappe(lieu)}`,
    `ORGANIZER;CN=Emilien Valain:mailto:${admin()}`, `ATTENDEE;CN=${echappe(email)};RSVP=TRUE:mailto:${email}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
}
