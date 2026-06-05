import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'

type Project = {
  title: LocalizedText
  description: LocalizedText
  tags: string[]
  repoUrl?: string
  repoDisabled?: boolean
  liveUrl?: string
  privacyUrl?: string
}

type LocalizedText = {
  pt: string
  en: string
}

const PROJECTS: Project[] = [
  {
    title: { pt: 'FTW Soluções (Flutter)', en: 'FTW Solutions (Flutter)' },
    description: {
      pt: 'Aplicativo mobile para agendamentos de serviços de estética automotiva e leva e trás de veículos, com fluxo de autenticação usando firebase, consumo de API de pagamento telas responsivas, focando em performance e experiência do usuário, utiliazdo como TCC para o curso de Engenharia de Software.',
      en: 'Mobile app for scheduling automotive detailing services and vehicle pickup/delivery, with authentication flow using Firebase and payment API integration, focused on performance and user experience, built as a Software Engineering capstone.',
    },
    tags: ['Flutter', 'Dart', 'Mercado Pago', 'Firebase', 'Mobile'],
    repoUrl: 'https://github.com/LuCasRochA2023/ftw_solucoes_tcc.git',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.ftwsolucoes.ftw_solucoes&pcampaignid=web_share',
  },
  {
    title: { pt: 'Site FTW Soluções (React)', en: 'FTW Solutions Website (React)' },
    description: {
      pt: 'Site para a empresa FTW Soluções, com informações sobre a empresa, serviços, contato, e solicitação de serviços.',
      en: 'Website for FTW Solutions with company info, services, contact, and service requests.',
    },
    tags: ['React', 'EmailJS','Web'],
    liveUrl: 'https://www.ftw-solucoes.net',
  },
  {
    title: { pt: 'Primeiro Portifólio (React)', en: 'First Portfolio (React)' },
    description: {
      pt: 'Primeiro portifólio criado com React com typescript, com informações sobre mim, projetos, experiências e contato.',
      en: 'First portfolio built with React and TypeScript, featuring my projects, experience, and contact.',
    },
    tags: ['React', 'Typescript', 'Web'],
    repoUrl: 'https://github.com/LuCasRochA2023/portifolio.git',
    liveUrl: 'https://portifolio-beta-livid.vercel.app',
  },
  {
    title: { pt: 'Smart Park (Flutter)', en: 'Smart Park (Flutter)' },
    description: {
      pt: 'Sistema de gerenciamento de lava jato com flutter, com informações sobre os serviços, e controle de agendamentos de veículos, com impressão de cupom de agendamento.',
      en: 'Car wash management system built with Flutter, including service details, vehicle scheduling control, and appointment coupon printing.',
    },
    tags: ['Flutter', 'Supabase', 'Mobile'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.ftw.gestor_inteligente&pcampaignid=web_share',
    privacyUrl: '/terms-of-use-smart-park',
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
  const isInternal = href.startsWith('/')

  if (isInternal) {
    return (
      <Link to={href} className={`${base} ${styles}`}>
        {children}
      </Link>
    )
  }

  return (
    <a href={href} className={`${base} ${styles}`}>
      {children}
    </a>
  )
}

function DisabledButton({
  children,
  title,
}: {
  children: React.ReactNode
  title: string
}) {
  return (
    <span
      aria-disabled="true"
      className="inline-flex cursor-not-allowed items-center justify-center rounded-lg bg-white/5 px-3 py-2 text-sm font-semibold text-zinc-400 ring-1 ring-white/10 opacity-60"
      title={title}
    >
      {children}
    </span>
  )
}

export function Projects() {
  const { lang, t } = useI18n()
  return (
    <section id="projetos" className="scroll-mt-24">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h2 className="text-balance text-2xl font-semibold tracking-tight">
            {t('projects.title')}
          </h2>
          <p className="mt-2 max-w-2xl text-pretty text-zinc-300">
            {t('projects.subtitle')}
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {PROJECTS.map((p) => (
          <article
            key={p.title.en}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 transition hover:bg-white/[0.07]"
          >
            <div className="absolute -right-16 -top-16 size-48 rounded-full bg-gradient-to-br from-sky-400/20 via-white/10 to-fuchsia-400/15 blur-2xl transition group-hover:from-sky-400/25" />

            <div className="relative flex h-full flex-col">
              <h3 className="text-lg font-semibold tracking-tight text-zinc-50">
                {p.title[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {p.description[lang]}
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
                    <DisabledButton title={t('projects.disabled')}>GitHub</DisabledButton>
                  ) : p.repoUrl ? (
                    <LinkButton href={p.repoUrl}>GitHub</LinkButton>
                  ) : null}
                  {p.liveUrl ? (
                    <LinkButton href={p.liveUrl} variant="primary">
                      {t('projects.cta.demo')}
                    </LinkButton>
                  ) : null}
                  {p.privacyUrl ? (
                    <LinkButton href={p.privacyUrl}>
                      <span className="inline-flex items-center gap-2">
                        <svg
                          viewBox="0 0 24 24"
                          className="size-4"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M12 3l7 3v6c0 4.5-3 8.2-7 9-4-0.8-7-4.5-7-9V6l7-3z"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M9.5 12.5l1.8 1.8 3.7-3.7"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {t('projects.cta.terms')}
                      </span>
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

