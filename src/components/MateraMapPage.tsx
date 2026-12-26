import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import SiteHeader from '@/components/SiteHeader';
import { materaMap, type MateraMapLocale } from '@/lib/matera-map';
import { absoluteUrl, localizedPath, materaMapPath } from '@/lib/site';

const routeColors = ['#986718', '#367745', '#28699b', '#8155a0', '#a84b37'];

export function materaMapMetadata(locale: MateraMapLocale): Metadata {
  const copy = materaMap[locale];
  const italian = absoluteUrl(materaMapPath);
  const chinese = absoluteUrl(localizedPath('zh-hant', materaMapPath));
  return {
    title: { absolute: copy.seoTitle },
    description: copy.description,
    alternates: {
      canonical: locale === 'it' ? italian : chinese,
      languages: { it: italian, 'zh-Hant': chinese, 'x-default': italian },
    },
  };
}

export default function MateraMapPage({ locale }: { locale: MateraMapLocale }) {
  const copy = materaMap[locale];
  const otherLocale = locale === 'it' ? 'zh-hant' : 'it';
  return (
    <>
      <SiteHeader locale={locale} />
      <main lang={locale === 'it' ? 'it' : 'zh-Hant'} className="section-container pt-28 pb-12 space-y-10 break-words">
        <section>
          <div className="flex flex-wrap gap-x-6 gap-y-2 mb-5">
            <Link href={localizedPath(locale)} className="underline">{copy.home}</Link>
            <Link
              href={localizedPath(otherLocale, materaMapPath)}
              hrefLang={otherLocale === 'it' ? 'it' : 'zh-Hant'}
              lang={otherLocale === 'it' ? 'it' : 'zh-Hant'}
              className="underline"
            >{otherLocale === 'it' ? 'Italiano' : '繁體中文'}</Link>
          </div>
          <h1 className="section-title">{copy.title}</h1>
          <p className="body-text max-w-3xl">{copy.intro}</p>
        </section>
        <nav aria-label={copy.menu}>
          <ol className="grid gap-3 sm:grid-cols-2">
            {copy.routes.map((route, index) => (
              <li className="card" key={route.title} style={{ borderInlineStart: `4px dashed ${routeColors[index]}` }}>
                <a className="underline" href={`#route-${index + 1}`}>{index + 1}. {route.title}</a>
              </li>
            ))}
          </ol>
        </nav>
        {copy.routes.map((route, index) => (
          <section key={route.title} id={`route-${index + 1}`} className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl font-bold">{index + 1}. {route.title}</h2>
            <p className="body-text">{route.overview}</p>
            <ol className="list-decimal pl-5 space-y-4">
              {route.stops.map((stop) => (
                <li key={stop.name}>
                  <h3 className="font-semibold">
                    {stop.href ? <Link href={stop.href} className="underline">{stop.name}</Link> : stop.name}
                  </h3>
                  <p className="body-text">{stop.description}</p>
                  <a className="underline" href={stop.source}>{copy.sourceLabel}</a>
                </li>
              ))}
            </ol>
            <p className="body-text">{route.advice}</p>
          </section>
        ))}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">{copy.tipTitle}</h2>
          <ul className="space-y-4">
            {copy.tips.map((tip) => (
              <li key={tip.title}><h3 className="font-semibold">{tip.title}</h3><p className="body-text">{tip.text}</p><a className="underline" href={tip.source}>{copy.sourceLabel}</a></li>
            ))}
          </ul>
          <ul className="space-y-2">
            {copy.extra.map((item) => <li key={item.title}><a className="underline" href={item.source}>{item.title}</a></li>)}
          </ul>
        </section>
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">{copy.faqTitle}</h2>
          {copy.faq.map((item) => (
            <div key={item.question}><h3 className="font-semibold">{item.question}</h3><p className="body-text">{item.answer}</p></div>
          ))}
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
