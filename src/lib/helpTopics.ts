/**
 * Registry for the Help Point (`/hilfe`) articles.
 *
 * The hub page, the cross-links at the bottom of each article and the sitemap
 * all read from this one list, so adding a guide means adding an entry here
 * plus the matching route folder — nothing else needs touching.
 *
 * Articles render in German for German visitors and in English for everyone
 * else (`bilingual`); metadata stays German, as the site resolves the locale
 * from a cookie rather than the URL, so a translation has no URL of its own to
 * be indexed at.
 */

export const HELP_PATH = '/hilfe'

export type HelpIcon = 'account' | 'profile' | 'sedcard' | 'story'

export interface HelpTopic {
  slug: string
  /** Full page title (also the <h1>). */
  title: string
  /** Short label for cards and cross-links. */
  short: string
  /** One-line summary, used on the hub cards and as the meta description. */
  description: string
  icon: HelpIcon
  /** Rough reading time in minutes, shown on the hub cards. */
  minutes: number
  /** English labels, used on pages rendered in English. */
  en: { title: string; short: string; description: string }
  /** The article itself has an English version (the others are German-only). */
  bilingual?: boolean
}

export const HELP_TOPICS: HelpTopic[] = [
  {
    slug: 'konto-erstellen',
    title: 'Konto erstellen – animierte Anleitung',
    short: 'Konto erstellen',
    description:
      'Sieh dir Schritt für Schritt an, wie die Registrierung auf NiceModels.ch funktioniert: vom Klick auf «Registrieren» bis zum fertigen Konto – am Laptop und am Handy.',
    icon: 'account',
    minutes: 2,
    en: {
      title: 'Create an account – animated guide',
      short: 'Create an account',
      description:
        'See step by step how signing up on NiceModels.ch works: from clicking “Register” to your finished account – on laptop and phone.',
    },
    bilingual: true,
  },
  {
    slug: 'profil-erstellen',
    title: 'Profil erstellen – Schritt für Schritt',
    short: 'Profil erstellen',
    description:
      'Von der Registrierung über die Verifizierung bis zum fertig ausgefüllten Profil: alle Schritte erklärt, inklusive der Angaben, die dein Profil vollständig machen.',
    icon: 'profile',
    minutes: 5,
    en: {
      title: 'Create your profile – step by step',
      short: 'Create your profile',
      description:
        'From registration and verification to a complete profile: every step explained, including the details that make your profile complete.',
    },
    bilingual: true,
  },
  {
    slug: 'sedcard',
    title: 'Sedcard aktivieren und optimal gestalten',
    short: 'Sedcard',
    description:
      'Was eine Sedcard ist, wie du sie im Dashboard aktivierst, wie lange sie läuft und womit du sie sichtbarer machst.',
    icon: 'sedcard',
    minutes: 4,
    en: {
      title: 'Activate and optimise your sedcard',
      short: 'Sedcard',
      description:
        'What a sedcard is, how to activate it in the dashboard, how long it runs and how to make it more visible.',
    },
    bilingual: true,
  },
  {
    slug: 'story-hochladen',
    title: 'Story hochladen – animierte Anleitung',
    short: 'Story hochladen',
    description:
      'So postest du als Model eine Story: Foto oder Video wählen, Anzeigedauer festlegen, posten – und wo sie danach 24 Stunden lang erscheint. Am Laptop und am Handy.',
    icon: 'story',
    minutes: 2,
    en: {
      title: 'Upload a story – animated guide',
      short: 'Upload a story',
      description:
        'How to post a story as a model: pick a photo or video, set the display time, post – and where it then appears for 24 hours. On laptop and phone.',
    },
    bilingual: true,
  },
]

export function helpTopic(slug: string): HelpTopic | undefined {
  return HELP_TOPICS.find(t => t.slug === slug)
}

export function helpUrl(slug: string): string {
  return `${HELP_PATH}/${slug}`
}
