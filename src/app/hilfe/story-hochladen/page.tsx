import type { Metadata } from 'next'
import { getLocale } from 'next-intl/server'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { Clock, PlayCircle } from 'lucide-react'
import { buildMetadata, buildBreadcrumbJsonLd } from '@/lib/seo'
import { HELP_PATH, helpTopic, helpUrl } from '@/lib/helpTopics'
import StoryDemo from '@/components/help/StoryDemo'
import {
  HelpBreadcrumb,
  HelpCta,
  HelpFaqList,
  HelpRelated,
  HelpSteps,
  type HelpFaq,
  type HelpStep,
} from '@/components/help/HelpArticle'

const SLUG = 'story-hochladen'
const topic = helpTopic(SLUG)!

// Metadata stays German like the rest of the Help Point: the locale comes from a
// cookie, not the URL, so there is no separate English URL to index.
export const metadata: Metadata = buildMetadata({
  path: helpUrl(SLUG),
  title: 'Story hochladen – animierte Anleitung für Models',
  description: topic.description,
  ogType: 'article',
})

type Lang = 'de' | 'en'

interface PageCopy {
  title: string
  short: string
  description: string
  minutes: string
  demoHeading: string
  demoIntro: string
  stepsHeading: string
  stepsIntro: string
  steps: HelpStep[]
  faqHeading: string
  faqs: HelpFaq[]
  cta: { title: string; text: string; label: string }
  crumbs: [string, string]
}

// The written version of what the animation shows, for readers who prefer
// text and for search engines (the animation itself is aria-hidden).
const COPY: Record<Lang, PageCopy> = {
  de: {
    title: topic.title,
    short: topic.short,
    description: topic.description,
    minutes: `ca. ${topic.minutes} Min.`,
    demoHeading: 'So postest du eine Story',
    demoIntro:
      'Die Anleitung spielt automatisch ab – wahlweise am Laptop oder am Handy. Mit «Zurück» und «Weiter» oder über die Leiste springst du zu jedem Schritt.',
    stepsHeading: 'Alle Schritte zum Nachlesen',
    stepsIntro: 'In einer Minute ist deine Story online.',
    steps: [
      {
        title: '«Story hochladen» öffnen',
        body: 'Klicke im Model-Dashboard links auf den pinken Button «Story hochladen» (am Handy über das Menü ☰). Auf der Startseite bringt dich als eingeloggtes Model auch der Kreis «Story hinzufügen» in der Story-Leiste direkt dorthin.',
        href: '/dashboard/model/upload-story',
        hrefLabel: 'Story hochladen',
      },
      {
        title: 'Foto oder Video auswählen',
        body: 'Klicke auf «Zum Hochladen klicken» und wähle eine Datei aus. Erlaubt sind Bilder und Videos bis 50 MB; am Handy kannst du auch direkt ein Foto oder Video aufnehmen.',
      },
      {
        title: 'Anzeigedauer festlegen',
        body: 'Bei Fotos wählst du, wie lange das Bild beim Ansehen angezeigt wird: 3, 5, 7 oder 10 Sekunden (vorausgewählt sind 5). Videos laufen in ihrer eigenen Länge.',
      },
      {
        title: '«Story posten»',
        body: 'Klicke auf «Story posten». Nach dem Hochladen erscheint die Bestätigung, und die Story steht unter «Aktive Stories» mit der Zeit, die sie noch läuft.',
      },
      {
        title: 'Deine Story auf der Startseite',
        body: 'Deine Story erscheint ganz vorne in der Story-Leiste auf der Startseite und der Models-Seite, als Kreis mit deinem Namen. Nach 24 Stunden verschwindet sie automatisch.',
        href: '/',
        hrefLabel: 'Zur Startseite',
      },
    ],
    faqHeading: 'Häufige Fragen',
    faqs: [
      {
        q: 'Wie lange ist meine Story sichtbar?',
        a: '24 Stunden ab dem Posten. Danach verschwindet sie automatisch aus der Story-Leiste – du musst nichts tun.',
      },
      {
        q: 'Welche Dateien kann ich hochladen?',
        a: 'Bilder und Videos bis 50 MB. Bei Fotos legst du zusätzlich fest, wie viele Sekunden sie angezeigt werden.',
      },
      {
        q: 'Kann ich mehrere Stories posten?',
        a: 'Ja. Alle laufenden Stories stehen unter «Aktive Stories». Besucher sehen sie nacheinander, wenn sie deinen Kreis in der Story-Leiste öffnen.',
      },
      {
        q: 'Kann ich eine Story vorzeitig löschen?',
        a: 'Ja. Fahre unter «Aktive Stories» mit der Maus über die Story und klicke auf das Papierkorb-Symbol.',
      },
      {
        q: 'Wer sieht meine Story?',
        a: 'Alle Besucher der Startseite und der Models-Seite. Sie öffnen deine Story mit einem Klick auf deinen Kreis in der Story-Leiste.',
      },
    ],
    cta: {
      title: 'Story posten',
      text: 'Zeig dich von deiner aktuellen Seite – eine Story ist in einer Minute online.',
      label: 'Story hochladen',
    },
    crumbs: ['Startseite', 'Hilfe'],
  },
  en: {
    title: topic.en.title,
    short: topic.en.short,
    description: topic.en.description,
    minutes: `approx. ${topic.minutes} min.`,
    demoHeading: 'How to post a story',
    demoIntro:
      'The guide plays automatically – on a laptop or on a phone. Use “Back” and “Next” or the bar to jump to any step.',
    stepsHeading: 'All steps to read',
    stepsIntro: 'Your story is live in a minute.',
    steps: [
      {
        title: 'Open “Upload Story”',
        body: 'In your model dashboard click the pink “Upload Story” button on the left (on a phone via the menu ☰). On the home page, the “Add Story” circle in the story bar takes signed-in models straight there too.',
        href: '/dashboard/model/upload-story',
        hrefLabel: 'Upload a story',
      },
      {
        title: 'Choose a photo or video',
        body: 'Click “Click to upload” and pick a file. Images and videos up to 50 MB are allowed; on a phone you can also take a photo or video right away.',
      },
      {
        title: 'Set the display time',
        body: 'For photos you choose how long the picture is shown when viewed: 3, 5, 7 or 10 seconds (5 is preselected). Videos play for their own length.',
      },
      {
        title: '“Post Story”',
        body: 'Click “Post Story”. After the upload a confirmation appears, and the story is listed under “Active stories” with the time it has left.',
      },
      {
        title: 'Your story on the home page',
        body: 'Your story appears first in the story bar on the home page and the models page, as a circle with your name. After 24 hours it disappears automatically.',
        href: '/',
        hrefLabel: 'Go to the home page',
      },
    ],
    faqHeading: 'Frequently asked questions',
    faqs: [
      {
        q: 'How long is my story visible?',
        a: '24 hours from posting. After that it disappears from the story bar by itself – you don’t have to do anything.',
      },
      {
        q: 'Which files can I upload?',
        a: 'Images and videos up to 50 MB. For photos you also choose how many seconds they are shown.',
      },
      {
        q: 'Can I post several stories?',
        a: 'Yes. All running stories are listed under “Active stories”. Visitors see them one after another when they open your circle in the story bar.',
      },
      {
        q: 'Can I delete a story early?',
        a: 'Yes. Under “Active stories”, move the mouse over the story and click the bin icon.',
      },
      {
        q: 'Who sees my story?',
        a: 'Everyone visiting the home page and the models page. They open your story with a click on your circle in the story bar.',
      },
    ],
    cta: {
      title: 'Post a story',
      text: 'Show what you are up to right now – a story is live in a minute.',
      label: 'Upload a story',
    },
    crumbs: ['Home', 'Help'],
  },
}

export default async function HelpStoryHochladenPage() {
  // German for German visitors; English for everyone else, as the guide has
  // only these two languages.
  const lang: Lang = (await getLocale()) === 'de' ? 'de' : 'en'
  const copy = COPY[lang]

  const howToJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: copy.title,
    description: copy.description,
    totalTime: 'PT1M',
    step: copy.steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.title,
      text: s.body,
    })),
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: copy.faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: copy.crumbs[0], path: '/' },
    { name: copy.crumbs[1], path: HELP_PATH },
    { name: copy.short, path: helpUrl(SLUG) },
  ])

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([howToJsonLd, faqJsonLd, breadcrumbJsonLd]),
        }}
      />

      <main className="mx-auto max-w-[900px] px-4 py-8 sm:py-12">
        <HelpBreadcrumb current={copy.short} lang={lang} />

        <header className="mb-8">
          <h1 className="mb-4 text-2xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
            {copy.title}
          </h1>
          <p className="mb-4 text-sm leading-relaxed text-gray-600 sm:text-base">
            {copy.description}
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400">
            <Clock className="h-3.5 w-3.5" />
            {copy.minutes}
          </span>
        </header>

        <section className="mb-12">
          <h2 className="mb-1 flex items-center gap-2 text-lg font-bold text-gray-900 sm:text-xl">
            <PlayCircle className="h-5 w-5 text-brand" />
            {copy.demoHeading}
          </h2>
          <p className="mb-5 text-sm text-gray-500">{copy.demoIntro}</p>
          <div className="xl:-mx-16">
            <StoryDemo lang={lang} />
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-1 text-lg font-bold text-gray-900 sm:text-xl">{copy.stepsHeading}</h2>
          <p className="mb-5 text-sm text-gray-500">{copy.stepsIntro}</p>
          <HelpSteps steps={copy.steps} />
        </section>

        <section>
          <h2 className="mb-5 text-lg font-bold text-gray-900 sm:text-xl">{copy.faqHeading}</h2>
          <HelpFaqList faqs={copy.faqs} />
        </section>

        <HelpCta
          title={copy.cta.title}
          text={copy.cta.text}
          href="/dashboard/model/upload-story"
          label={copy.cta.label}
        />

        <HelpRelated currentSlug={SLUG} lang={lang} />
      </main>

      <Footer />
    </>
  )
}
