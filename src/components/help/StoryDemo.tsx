'use client'

import GuidePlayer, { type GuideScript, type GuideStep } from './GuidePlayer'
import { DashboardOverlay, DashboardPage, dashHeader, dashTabTitle, dashUrl } from './DashboardDemoScreens'
import type { Lang } from './SignupDemoScreens'

/**
 * Animated walkthrough of posting a story: the sidebar button, picking a photo
 * (on the iPhone through Safari's photo menu), the display time, posting, and
 * the story's circle at the top of the home page. Played by `GuidePlayer` on
 * the dashboard copies in `DashboardDemoScreens`.
 */

const STEPS: GuideStep[] = [
  {
    title: { de: '«Story hochladen» öffnen', en: 'Open “Upload Story”' },
    text: {
      de: {
        laptop: 'Im Dashboard findest du links den pinken Button «Story hochladen». Auf der Startseite bringt dich als Model auch der Kreis «Story hinzufügen» direkt dorthin.',
        phone: 'Tippe im Dashboard oben links auf das Menü ☰ und dann auf den pinken Button «Story hochladen». Auf der Startseite bringt dich als Model auch der Kreis «Story hinzufügen» direkt dorthin.',
      },
      en: {
        laptop: 'In your dashboard you find the pink “Upload Story” button on the left. On the home page, the “Add Story” circle takes models straight there too.',
        phone: 'In your dashboard tap the menu ☰ in the top left, then the pink “Upload Story” button. On the home page, the “Add Story” circle takes models straight there too.',
      },
    },
    beats: {
      laptop: [{ at: 'nav-story', click: true, go: 'story' }],
      phone: [
        { at: 'nav-menu', click: true, set: ['drawer'] },
        { at: 'nav-story', click: true, go: 'story', unset: ['drawer'] },
      ],
    },
  },
  {
    title: { de: 'Foto oder Video auswählen', en: 'Choose a photo or video' },
    text: {
      de: {
        laptop: 'Klicke auf das Feld «Zum Hochladen klicken» und wähle ein Bild oder Video von deinem Computer – bis 50 MB.',
        phone: 'Tippe auf «Zum Hochladen klicken» und wähle «Fotomediathek» – oder nimm direkt ein Foto oder Video auf. Erlaubt sind Bilder und Videos bis 50 MB.',
      },
      en: {
        laptop: 'Click the “Click to upload” box and pick an image or video from your computer – up to 50 MB.',
        phone: 'Tap “Click to upload” and choose “Photo Library” – or take a photo or video right away. Images and videos up to 50 MB are allowed.',
      },
    },
    beats: {
      laptop: [
        { at: 'story-pick', click: true },
        { wait: 900, set: ['picked'] },
      ],
      phone: [
        { at: 'story-pick', click: true, set: ['sheet'], hold: 900 },
        { at: 'story-library', click: true, unset: ['sheet'] },
        { wait: 700, set: ['picked'] },
      ],
    },
  },
  {
    title: { de: 'Anzeigedauer festlegen', en: 'Set the display time' },
    text: {
      de: 'Bei Fotos legst du fest, wie lange das Bild beim Ansehen stehen bleibt: 3, 5, 7 oder 10 Sekunden. Videos laufen in ihrer eigenen Länge.',
      en: 'For photos you set how long the picture stays on screen when viewed: 3, 5, 7 or 10 seconds. Videos play for their own length.',
    },
    beats: [
      { at: 'story-duration', click: true, set: ['durOpen'], reserve: 220 },
      { at: 'story-dur-7', click: true, set: ['dur7'], unset: ['durOpen'] },
    ],
  },
  {
    title: { de: '«Story posten»', en: '“Post Story”' },
    text: {
      de: {
        laptop: 'Klicke auf «Story posten». Oben erscheint die Bestätigung, und unter «Aktive Stories» siehst du deine Story mit der Zeit, die sie noch läuft. Du kannst auch mehrere posten – sie laufen nacheinander.',
        phone: 'Tippe auf «Story posten». Oben erscheint die Bestätigung, und unter «Aktive Stories» siehst du deine Story mit der Zeit, die sie noch läuft. Du kannst auch mehrere posten – sie laufen nacheinander.',
      },
      en: {
        laptop: 'Click “Post Story”. A confirmation appears at the top, and under “Active stories” you see your story with the time it has left. You can post several – they play one after another.',
        phone: 'Tap “Post Story”. A confirmation appears at the top, and under “Active stories” you see your story with the time it has left. You can post several – they play one after another.',
      },
    },
    beats: [
      { at: 'story-post', click: true, set: ['posting'] },
      { wait: 1300, set: ['posted'], unset: ['posting'], show: 'story-success' },
      { wait: 700, show: 'story-active' },
    ],
  },
  {
    title: { de: 'Fertig – deine Story ist online', en: 'Done – your story is live' },
    text: {
      de: {
        laptop: 'Ein Klick auf das Logo bringt dich zur Startseite: Deine Story steht ganz vorne in der Story-Leiste, als Kreis mit deinem Namen – auch auf der Models-Seite. Nach 24 Stunden verschwindet sie von selbst.',
        phone: 'Tippe oben auf das Logo, um zur Startseite zu gehen: Deine Story steht ganz vorne in der Story-Leiste, als Kreis mit deinem Namen – auch auf der Models-Seite. Nach 24 Stunden verschwindet sie von selbst.',
      },
      en: {
        laptop: 'A click on the logo takes you to the home page: your story is first in the story bar, as a circle with your name – on the models page too. After 24 hours it disappears by itself.',
        phone: 'Tap the logo at the top to go to the home page: your story is first in the story bar, as a circle with your name – on the models page too. After 24 hours it disappears by itself.',
      },
    },
    beats: {
      laptop: [{ at: 'nav-logo', click: true, go: 'public' }],
      phone: [{ at: 'nav-logo-top', click: true, go: 'public' }],
    },
  },
]

const SCRIPT: GuideScript = {
  steps: STEPS,
  initialScreen: 'home',
  url: dashUrl,
  tabTitle: dashTabTitle,
  headerHeight: dashHeader,
  renderPage: v => <DashboardPage {...v} />,
  renderOverlay: v => <DashboardOverlay {...v} />,
  menuFlags: ['drawer', 'durOpen'],
}

export default function StoryDemo({ lang = 'de' }: { lang?: Lang }) {
  return <GuidePlayer script={SCRIPT} lang={lang} />
}
