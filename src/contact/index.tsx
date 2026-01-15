import emailjs from '@emailjs/browser'
import { useMemo, useRef, useState } from 'react'

function getSaoPauloDayKey(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date)

  const y = parts.find((p) => p.type === 'year')?.value ?? '0000'
  const m = parts.find((p) => p.type === 'month')?.value ?? '00'
  const d = parts.find((p) => p.type === 'day')?.value ?? '00'
  return `${y}-${m}-${d}`
}

type DailyLimitStore = Record<string, number>

function getDailyLimitCount(dayKey: string, email: string) {
  try {
    const raw = localStorage.getItem(`contact_email_limit_v1:${dayKey}`)
    const parsed = (raw ? JSON.parse(raw) : {}) as DailyLimitStore
    return typeof parsed[email] === 'number' ? parsed[email] : 0
  } catch {
    return 0
  }
}

function incrementDailyLimit(dayKey: string, email: string) {
  try {
    const key = `contact_email_limit_v1:${dayKey}`
    const raw = localStorage.getItem(key)
    const parsed = (raw ? JSON.parse(raw) : {}) as DailyLimitStore
    const current = typeof parsed[email] === 'number' ? parsed[email] : 0
    parsed[email] = current + 1
    localStorage.setItem(key, JSON.stringify(parsed))
  } catch {
    // ignore (best-effort)
  }
}

type ContactLink = {
  label: string
  href: string
  variant?: 'ghost'
}

const CONTACT_LINKS: ContactLink[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lucas-rocha-7a887a249/', variant: 'ghost' },
  { label: 'GitHub', href: 'https://github.com/LuCasRochA2023', variant: 'ghost' },
  { label: 'Instagram', href: 'https://www.instagram.com/lukascdr90s/', variant: 'ghost' },
]

function ButtonLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
  variant?: 'ghost'
}) {
  const base =
    'inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400'
  const styles = 'bg-white/5 text-zinc-50 ring-1 ring-white/10 hover:bg-white/10'

  return (
    <a href={href} className={`${base} ${styles}`}>
      {children}
    </a>
  )
}

export function Contact() {
  const [status, setStatus] = useState<
    | { state: 'idle' }
    | { state: 'sending' }
    | { state: 'sent' }
    | { state: 'error'; message: string }
  >({ state: 'idle' })

  const [emailValue, setEmailValue] = useState('')

  const emailjsConfig = useMemo(() => {
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined
    const toEmail = import.meta.env.VITE_EMAILJS_TO_EMAIL as string | undefined
    const toName = import.meta.env.VITE_EMAILJS_TO_NAME as string | undefined
    return { serviceId, templateId, publicKey, toEmail, toName }
  }, [])

  // Your template uses {{to_email}}, so we require it here to avoid "recipients address is empty".
  const isConfigured =
    Boolean(emailjsConfig.serviceId) &&
    Boolean(emailjsConfig.templateId) &&
    Boolean(emailjsConfig.publicKey) &&
    Boolean(emailjsConfig.toEmail)

  const isSubmittingRef = useRef(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (isSubmittingRef.current) return

    if (!isConfigured) {
      setStatus({
        state: 'error',
        message:
          'EmailJS não configurado. Defina VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY e VITE_EMAILJS_TO_EMAIL.',
      })
      return
    }

    const normalizedEmail = emailValue.trim().toLowerCase()
    const dayKey = getSaoPauloDayKey()
    const sentToday = getDailyLimitCount(dayKey, normalizedEmail)
    if (sentToday >= 3) {
      setStatus({
        state: 'error',
        message:
          'Limite diário atingido: você só pode enviar 3 mensagens por dia com este e-mail. Tente novamente amanhã.',
      })
      return
    }

    setStatus({ state: 'sending' })
    isSubmittingRef.current = true
    const form = e.currentTarget

    try {
      const res = await emailjs.sendForm(
        emailjsConfig.serviceId!,
        emailjsConfig.templateId!,
        form,
        {
          publicKey: emailjsConfig.publicKey!,
        },
      )
      form.reset()
      setEmailValue('')
      incrementDailyLimit(dayKey, normalizedEmail)
      setStatus({ state: 'sent' })
      if (import.meta.env.DEV) {
        // eslint-disable-next-line no-console
        console.info('[EmailJS] sent', res.status, res.text)
      }
    } catch (err) {
      const maybe = err as unknown as { status?: number; text?: string }
      const message =
        typeof maybe?.text === 'string'
          ? `${maybe.text}${typeof maybe?.status === 'number' ? ` (status ${maybe.status})` : ''}`
          : err instanceof Error
            ? err.message
            : 'Falha ao enviar. Tente novamente.'
      setStatus({ state: 'error', message })
      if (import.meta.env.DEV) {
        // eslint-disable-next-line no-console
        console.error('[EmailJS] error', err)
      }
    } finally {
      isSubmittingRef.current = false
    }
  }

  return (
    <section id="contato" className="scroll-mt-24">
      <h2 className="text-balance text-2xl font-semibold tracking-tight">Contato</h2>

      <div className="mt-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 sm:p-6">
        <p className="text-pretty text-base font-medium text-zinc-100">
          Precisa de soluções para seu negocio mobile ou web? Entre em contato
        </p>
        <p className="mt-2 max-w-2xl text-pretty text-sm text-zinc-300">
          Me chame e vamos conversar sobre o que você precisa construir.
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <form onSubmit={onSubmit} className="grid gap-4">
            {/* Template expects {{to_email}} */}
            <input type="hidden" name="to_email" value={emailjsConfig.toEmail ?? ''} />
            {emailjsConfig.toName ? (
              <input type="hidden" name="to_name" value={emailjsConfig.toName} />
            ) : null}
            <input
              type="hidden"
              name="time"
              value={new Date().toLocaleString('pt-BR', {
                timeZone: 'America/Sao_Paulo',
              })}
            />

            <div className="grid gap-2">
              <label htmlFor="name" className="text-sm font-medium text-zinc-200">
                Nome
              </label>
              <input
                id="name"
                name="name"
                required
                className="h-11 rounded-lg bg-zinc-950/40 px-3 text-sm text-zinc-50 ring-1 ring-white/10 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-sky-400"
                placeholder="Seu nome"
                autoComplete="name"
              />
            </div>

            <div className="grid gap-2">
              <label htmlFor="email" className="text-sm font-medium text-zinc-200">
                E-mail
              </label>
              {/* Template expects {{email}} */}
              <input type="hidden" name="email" value={emailValue} />
              <input
                id="email"
                name="reply_to"
                type="email"
                required
                value={emailValue}
                onChange={(e) => setEmailValue(e.currentTarget.value)}
                className="h-11 rounded-lg bg-zinc-950/40 px-3 text-sm text-zinc-50 ring-1 ring-white/10 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-sky-400"
                placeholder="voce@exemplo.com"
                autoComplete="email"
              />
            </div>

            <div className="grid gap-2">
              <label htmlFor="message" className="text-sm font-medium text-zinc-200">
                Mensagem
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="rounded-lg bg-zinc-950/40 p-3 text-sm text-zinc-50 ring-1 ring-white/10 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-sky-400"
                placeholder="Como posso te ajudar?"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={!isConfigured || status.state === 'sending'}
                className="inline-flex items-center justify-center rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status.state === 'sending' ? 'Enviando…' : 'Enviar mensagem'}
              </button>

              {status.state === 'sent' ? (
                <span className="text-sm font-medium text-emerald-300">
                  Mensagem enviada com sucesso!
                </span>
              ) : status.state === 'error' ? (
                <span className="text-sm font-medium text-rose-300">
                  {status.message}
                </span>
              ) : null}
            </div>

            {!isConfigured ? (
              <p className="text-xs text-zinc-400">
                Configure o EmailJS (incluindo <code className="text-zinc-300">VITE_EMAILJS_TO_EMAIL</code>)
                para habilitar o envio.
              </p>
            ) : null}
          </form>

          <div className="grid content-start gap-3">
            <p className="text-sm text-zinc-300">
              Prefere falar por redes? Me encontre aqui:
            </p>
            <div className="flex flex-wrap gap-3">
              {CONTACT_LINKS.map((l) => (
                <ButtonLink key={l.label} href={l.href} variant={l.variant}>
                  {l.label}
                </ButtonLink>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

