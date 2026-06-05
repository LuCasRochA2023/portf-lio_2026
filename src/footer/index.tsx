import { useI18n } from '../i18n'

const YEAR = new Date().getFullYear()

type FooterLink = {
  label: string
  href: string
}

const LINKS: FooterLink[] = [
  { label: 'GitHub', href: 'https://github.com/LuCasRochA2023' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lucas-rocha-7a887a249/' },
  { label: 'Email', href: 'mailto:lucas@example.com' },
]

export function Footer() {
  const { t } = useI18n()
  return (
    <footer className="mt-16 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <a
              href="#inicio"
              className="inline-flex items-center gap-2 font-semibold tracking-tight text-zinc-50 hover:text-white"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-white/10 ring-1 ring-white/10">
                <span className="text-sm font-bold">LR</span>
              </span>
              <span>
                Lucas <span className="text-zinc-300">Rocha</span>
              </span>
            </a>
            <p className="mt-2 text-sm text-zinc-400">
              © {YEAR} Lucas Rocha. {t('footer.rights')}
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:items-end">
            <nav className="flex flex-wrap gap-2" aria-label="Links do rodapé">
              {LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith('http') ? '_blank' : undefined}
                  rel={l.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="rounded-lg bg-white/5 px-3 py-2 text-sm font-semibold text-zinc-200 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-zinc-50"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <a
              href="#inicio"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-3 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-sky-400"
            >
              {t('footer.backTop')}
              <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden="true">
                <path
                  d="M12 5l7 7M12 5L5 12M12 5v14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

