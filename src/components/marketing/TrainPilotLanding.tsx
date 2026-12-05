import type { Metadata } from 'next';
import Image from 'next/image';
import localFont from 'next/font/local';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import TrainPilotHero from '@/components/marketing/TrainPilotHero';
import { ProductHeader, ProductFooter } from '@/components/marketing/MarketingShell';
import { APP_STORE_APP_ID, SITE, STORE, plainText, trainpilotCopy, type TrainPilotCopy } from '@/i18n/trainpilot';
import s from '@/components/marketing/marketing.module.css';
import t from '@/components/marketing/trainpilot.module.css';
const body = localFont({ src: [{ path: '../../../public/marketing/fonts/HankenGrotesk_400Regular.ttf', weight: '400' }, { path: '../../../public/marketing/fonts/HankenGrotesk_600SemiBold.ttf', weight: '600' }], variable: '--font-body', display: 'swap' });
const display = localFont({ src: '../../../public/marketing/fonts/SchibstedGrotesk_600SemiBold.ttf', weight: '600', variable: '--font-display', display: 'swap' });

type Lang = keyof typeof trainpilotCopy;
const languages = { en: '/', es: '/es', 'x-default': '/' };

// English at trainpilot.pablogarces.dev/, Spanish at /es (rewrites in next.config.ts).
// itunes renders Safari's Smart App Banner: <meta name="apple-itunes-app" content="app-id=…">.
export function trainpilotMetadata(lang: Lang): Metadata {
  const c = trainpilotCopy[lang];
  return { metadataBase: new URL(SITE), title: c.meta.title, description: c.meta.description, alternates: { canonical: c.path, languages }, itunes: { appId: APP_STORE_APP_ID }, icons: { icon: '/marketing/trainpilot-favicon.png', apple: '/images/trainpilot-icon.webp' }, openGraph: { title: c.meta.ogTitle, description: c.meta.ogDescription, url: c.path, locale: c.meta.ogLocale, images: ['/marketing/trainpilot-run-home.webp'] } };
}

// What search engines and assistants read: the app (iOS only; there is no public Play
// listing) and the FAQ below. sameAs lists only profiles already linked on this site.
function structuredData(c: TrainPilotCopy) {
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'SoftwareApplication', '@id': `${SITE}/#app`, name: 'TrainPilot', description: c.meta.description, applicationCategory: 'HealthApplication', operatingSystem: 'iOS', inLanguage: ['en', 'es'], url: STORE, downloadUrl: STORE, image: `${SITE}/images/trainpilot-icon.webp`, screenshot: [`${SITE}/marketing/trainpilot-run-home.webp`, `${SITE}/marketing/trainpilot-gym-workout-detail.webp`], offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, author: { '@type': 'Person', name: 'Pablo Garces', url: 'https://pablogarces.dev', sameAs: ['https://github.com/PabloG55', 'https://linkedin.com/in/pablogarces5'] } },
    { '@type': 'FAQPage', '@id': `${SITE}${c.path === '/' ? '/' : c.path}#questions`, inLanguage: c.lang, mainEntity: c.faq.items.map(item => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: plainText(item.a) } })) },
  ] };
}

function Facts({ items }: { items: { title: string; text: string }[] }) {
  return <ul className={t.facts}>{items.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}</ul>;
}

function Shot({ src, alt, caption, side }: { src: string; alt: string; caption: string; side: 'run' | 'gym' }) {
  return <div className={`${t.shot} ${side === 'run' ? t.runShot : t.gymShot}`}><Reveal className={t.shotWrap}><div className={t.shotPhone}><Image src={src} alt={alt} width={1080} height={2341} sizes="(max-width: 860px) 280px, 340px" /></div><p className={t.shotCaption}>{caption}</p></Reveal></div>;
}

export default function TrainPilotLanding({ lang }: { lang: Lang }) {
  const c = trainpilotCopy[lang];
  const jsonLd = JSON.stringify(structuredData(c)).replace(/</g, '\\u003c');
  return <div id="top" className={`${s.page} ${t.page} ${body.variable} ${display.variable}`}>
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
<ProductHeader name="TrainPilot" icon="/images/trainpilot-icon.webp" navLabel={c.header.nav} links={c.header.links} action={{ label: c.header.action, href: STORE }} language={c.header.language} />
<main>
<TrainPilotHero store={STORE} copy={{ ...c.hero, download: c.download, note: c.note }} />
<section id="run" className={t.section}><div className={`${t.container} ${t.grid}`}>
  <Reveal className={t.runText}><span className={`${t.label} ${t.labelRun}`}>{c.run.label}</span><h2 className={`${t.display} ${t.h2}`}>{c.run.h2}</h2><p className={t.lead}>{c.run.lead}</p><Facts items={c.run.facts} /></Reveal>
  <Shot side="run" src="/marketing/trainpilot-run-plan.webp" alt={c.run.alt} caption={c.run.caption} />
</div></section>
<section id="gym" className={t.section}><div className={`${t.container} ${t.grid}`}>
  <Shot side="gym" src="/marketing/trainpilot-gym-history.webp" alt={c.gym.alt} caption={c.gym.caption} />
  <Reveal className={t.gymText}><span className={`${t.label} ${t.labelGym}`}>{c.gym.label}</span><h2 className={`${t.display} ${t.h2}`}>{c.gym.h2}</h2><p className={t.lead}>{c.gym.lead}</p><Facts items={c.gym.facts} /></Reveal>
</div></section>
<section id="watch" className={`${t.section} ${t.band}`}><div className={`${t.container} ${t.grid}`}>
  <Reveal className={t.bandText}><span className={`${t.label} ${t.labelWatch}`}>Apple Watch</span><h2 className={`${t.display} ${t.h2}`}>{c.watch.h2}</h2><p className={t.lead}>{c.watch.lead}</p></Reveal>
  <Reveal className={t.watches}>
    <figure className={`${t.watch} ${t.watchRun}`}><div className={t.watchCase}><Image src="/marketing/trainpilot-watch-run.webp" alt={c.watch.runAlt} width={208} height={248} /></div><figcaption>{c.watch.runCaption}</figcaption></figure>
    <figure className={`${t.watch} ${t.watchGym}`}><div className={t.watchCase}><Image src="/marketing/trainpilot-watch-gym.webp" alt={c.watch.gymAlt} width={162} height={197} /></div><figcaption>{c.watch.gymCaption}</figcaption></figure>
  </Reveal>
  <div className={t.toolsRow}><h3 className={t.toolsHead}>{c.watch.toolsHead}</h3><ul className={t.tools}>{c.watch.tools.map(tool => <li key={tool.title}><strong>{tool.title}</strong><p>{tool.text}</p></li>)}</ul></div>
</div></section>
<section id="questions" className={t.section}><div className={`${t.container} ${t.grid}`}>
  <div className={t.faqHead}><h2 className={`${t.display} ${t.h2}`}>{c.faq.h2}</h2><a className={t.supportLink} href={`${SITE}/support`}>{c.faq.support} <ArrowUpRight size={16} /></a></div>
  <div className={t.faqList}>{c.faq.items.map(item => <details key={item.q}><summary>{item.q}</summary><p>{item.a.map((part, i) => typeof part === 'string' ? part : <a key={i} href={part.href}>{part.text}</a>)}</p></details>)}</div>
</div></section>
<section className={t.closing}><div className={t.field} aria-hidden="true"><span /><span /></div><Reveal className={t.container}>
  <Image src="/images/trainpilot-icon.webp" alt="" width={96} height={96} />
  <h2 className={`${t.display} ${t.h2}`}>{c.closing}</h2>
  <a className={t.button} href={STORE}>{c.download}</a>
  <p className={t.note}>{c.note}</p>
</Reveal></section>
</main><ProductFooter name="TrainPilot" app="trainpilot" lang={c.lang} language={c.header.language} /></div>;
}
