type Project = {
  title: string
  description: string
  tags: string[]
  repoUrl?: string
  repoDisabled?: boolean
  liveUrl?: string
}

const PROJECTS: Project[] = [
  {
    title: 'FTW Soluções (Flutter)',
    description:
      'Aplicativo mobile para agendamentos de serviços de estética automotiva e leva e trás de veículos, com fluxo de autenticação usando firebase, consumo de API de pagamento telas responsivas, focando em performance e experiência do usuário, utiliazdo como TCC para o curso de Engenharia de Software.',
    tags: ['Flutter', 'Dart', 'Mercado Pago', 'Firebase', 'Mobile'],
    repoUrl: 'https://github.com/LuCasRochA2023/ftw_solucoes_tcc.git',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.ftwsolucoes.ftw_solucoes&pcampaignid=web_share',
  },
  {
    title: 'Site FTW Soluções (React)',
    description:
      'Site para a empresa FTW Soluções, com informações sobre a empresa, serviços, contato, e solicitação de serviços.',
    tags: ['React', 'EmailJS','Web'],
    liveUrl: 'https://www.ftw-solucoes.net',
    repoDisabled: true,
  },
  {
    title: 'Primeiro Portifólio (React)',
    description:
      'Primeiro portifólio criado com React com typescript, com informações sobre mim, projetos, experiências e contato.',
    tags: ['React', 'Typescript', 'Web'],
    repoUrl: 'https://github.com/LuCasRochA2023/portifolio.git',
    liveUrl: 'https://portifolio-beta-livid.vercel.app',
  },
  {
    title: 'Sistema de Gerenciamento de lava jato (Flutter)',
    description: 'Sistema de gerenciamento de lava jato com flutter, com informações sobre os serviços, e controle de agendamentos de veículos, com impressão de cupom de agendamento.',
    tags: ['Flutter', 'Supabase', 'Mobile'],
    repoUrl: '#',
    repoDisabled: true,
  },
]

function LinkButton({
  href,
  children,
  variant = 'ghost',
}: {
  href: string
  children: React.ReactNode
  variant?: 'ghost' | 'primary'
}) {
  const base =
    'inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400'
  const styles =
    variant === 'primary'
      ? 'bg-sky-500 text-zinc-950 hover:bg-sky-400'
      : 'bg-white/5 text-zinc-50 ring-1 ring-white/10 hover:bg-white/10'

  return (
    <a href={href} className={`${base} ${styles}`}>
      {children}
    </a>
  )
}

function DisabledButton({ children }: { children: React.ReactNode }) {
  return (
    <span
      aria-disabled="true"
      className="inline-flex cursor-not-allowed items-center justify-center rounded-lg bg-white/5 px-3 py-2 text-sm font-semibold text-zinc-400 ring-1 ring-white/10 opacity-60"
      title="Indisponível"
    >
      {children}
    </span>
  )
}

export function Projects() {
  return (
    <section id="projetos" className="scroll-mt-24">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h2 className="text-balance text-2xl font-semibold tracking-tight">
            Projetos
          </h2>
          <p className="mt-2 max-w-2xl text-pretty text-zinc-300">
            Alguns trabalhos recentes (substitua os links e descrições pelos seus projetos reais).
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {PROJECTS.map((p) => (
          <article
            key={p.title}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 transition hover:bg-white/[0.07]"
          >
            <div className="absolute -right-16 -top-16 size-48 rounded-full bg-gradient-to-br from-sky-400/20 via-white/10 to-fuchsia-400/15 blur-2xl transition group-hover:from-sky-400/25" />

            <div className="relative flex h-full flex-col">
              <h3 className="text-lg font-semibold tracking-tight text-zinc-50">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {p.description}
              </p>

              {/* Footer (sempre alinhado na mesma posição em todos os cards) */}
              <div className="mt-auto pt-5">
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-zinc-950/40 px-2.5 py-1 text-xs font-medium text-zinc-200 ring-1 ring-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {p.repoDisabled ? (
                    <DisabledButton>GitHub</DisabledButton>
                  ) : p.repoUrl ? (
                    <LinkButton href={p.repoUrl}>GitHub</LinkButton>
                  ) : null}
                  {p.liveUrl ? (
                    <LinkButton href={p.liveUrl} variant="primary">
                      Ver demo
                    </LinkButton>
                  ) : null}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects

