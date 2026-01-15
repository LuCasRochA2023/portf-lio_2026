import { useEffect, useId, useState } from 'react'

type NavItem = {
  label: string
  href: string
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contato', href: '#contato' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const mobileNavId = useId()

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  const onNavClick = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/70 backdrop-blur supports-[backdrop-filter]:bg-zinc-950/50">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] rounded-md bg-zinc-900 px-3 py-2 text-sm font-medium text-zinc-50 shadow-lg ring-1 ring-white/10"
      >
        Pular para o conteúdo
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <a
            href="#inicio"
            className="group inline-flex items-center gap-2 font-semibold tracking-tight text-zinc-50"
            aria-label="Ir para o início"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-white/10 ring-1 ring-white/10 transition group-hover:bg-white/15">
              <span className="text-sm font-bold text-zinc-50">LR</span>
            </span>
            <span className="hidden sm:block">
              Lucas <span className="text-zinc-300">Rocha</span>
            </span>
          </a>
        </div>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition hover:bg-white/5 hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contato"
            className="ml-2 inline-flex items-center justify-center rounded-lg bg-sky-500 px-3 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            Fale comigo
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-zinc-200 ring-1 ring-white/10 transition hover:bg-white/5 hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 md:hidden"
          aria-expanded={open}
          aria-controls={mobileNavId}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? 'Fechar menu' : 'Abrir menu'}</span>
          {open ? (
            <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
              <path
                d="M4 6h16M4 12h16M4 18h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open ? (
        <div className="md:hidden">
          <button
            type="button"
            className="fixed inset-0 z-40 cursor-default bg-black/40"
            aria-label="Fechar menu"
            onClick={() => setOpen(false)}
          />
          <div
            id={mobileNavId}
            className="absolute left-0 right-0 top-16 z-50 border-b border-white/10 bg-zinc-950/95 backdrop-blur supports-[backdrop-filter]:bg-zinc-950/80"
          >
            <nav className="mx-auto max-w-6xl px-4 py-3" aria-label="Navegação móvel">
              <div className="grid gap-1">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={onNavClick}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 transition hover:bg-white/5 hover:text-zinc-50"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#contato"
                  onClick={onNavClick}
                  className="mt-1 inline-flex items-center justify-center rounded-lg bg-sky-500 px-3 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-sky-400"
                >
                  Fale comigo
                </a>
              </div>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  )
}

export default Header

