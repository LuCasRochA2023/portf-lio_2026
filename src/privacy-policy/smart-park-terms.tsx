import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'

export function TermsOfUseSmartPark() {
  const { lang, setLang, t } = useI18n()

  return (
    <div className="min-h-dvh bg-zinc-950 text-zinc-50">
      <main className="mx-auto max-w-3xl px-4 py-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 transition hover:text-sky-300"
          >
            <span aria-hidden="true">←</span>
            {t('terms.back')}
          </Link>
          <div className="flex items-center gap-1 rounded-lg bg-white/5 p-1 ring-1 ring-white/10">
            <button
              type="button"
              onClick={() => setLang('pt')}
              className={`rounded-md px-2 py-1 text-xs font-semibold transition ${
                lang === 'pt'
                  ? 'bg-sky-500 text-zinc-950'
                  : 'text-zinc-200 hover:text-zinc-50'
              }`}
              aria-label="Idioma: PT"
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-md px-2 py-1 text-xs font-semibold transition ${
                lang === 'en'
                  ? 'bg-sky-500 text-zinc-950'
                  : 'text-zinc-200 hover:text-zinc-50'
              }`}
              aria-label="Idioma: EN"
            >
              EN
            </button>
          </div>
        </div>

        <h1 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-white">
          {t('terms.title')}
        </h1>
        <p className="mt-2 text-sm text-zinc-400">{t('terms.updated')}</p>

        <p className="mt-6 text-sm leading-relaxed text-zinc-300">
          {t('terms.intro')}
        </p>

        <section className="mt-8 text-sm text-zinc-300">
          <h2 className="text-lg font-semibold text-white">{t('terms.account')}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>{t('terms.account.item1')}</li>
            <li>{t('terms.account.item2')}</li>
            <li>{t('terms.account.item3')}</li>
          </ul>
        </section>

        <section className="mt-8 text-sm text-zinc-300">
          <h2 className="text-lg font-semibold text-white">
            {t('terms.management')}
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>{t('terms.management.item1')}</li>
            <li>{t('terms.management.item2')}</li>
            <li>{t('terms.management.item3')}</li>
          </ul>
        </section>

        <section className="mt-8 text-sm text-zinc-300">
          <h2 className="text-lg font-semibold text-white">{t('terms.availability')}</h2>
          <p className="mt-3 leading-relaxed">
            {t('terms.availability.text')}
          </p>
        </section>

        <section className="mt-8 text-sm text-zinc-300">
          <h2 className="text-lg font-semibold text-white">{t('terms.privacy')}</h2>
          <p className="mt-3 leading-relaxed">
            {t('terms.privacy.text')}
          </p>
        </section>

        <section className="mt-8 text-sm text-zinc-300">
          <h2 className="text-lg font-semibold text-white">{t('terms.contact')}</h2>
          <p className="mt-3 leading-relaxed">
            {t('terms.contact.text')}{' '}
            <a
              href="mailto:mrlukas2012@hotmail.com"
              className="text-sky-400 hover:text-sky-300"
            >
              mrlukas2012@hotmail.com
            </a>
            .
          </p>
        </section>
      </main>
    </div>
  )
}

export default TermsOfUseSmartPark
