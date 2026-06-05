import { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type Lang = 'pt' | 'en'

type Dictionary = Record<string, Record<Lang, string>>

const STRINGS: Dictionary = {
  'header.skip': { pt: 'Pular para o conteúdo', en: 'Skip to content' },
  'header.brand': { pt: 'Ir para o início', en: 'Go to home' },
  'header.nav.home': { pt: 'Início', en: 'Home' },
  'header.nav.about': { pt: 'Sobre', en: 'About' },
  'header.nav.projects': { pt: 'Projetos', en: 'Projects' },
  'header.nav.contact': { pt: 'Contato', en: 'Contact' },
  'header.nav.label': { pt: 'Navegação principal', en: 'Main navigation' },
  'header.nav.mobile': { pt: 'Navegação móvel', en: 'Mobile navigation' },
  'header.cta': { pt: 'Fale comigo', en: 'Let’s talk' },
  'header.menu.open': { pt: 'Abrir menu', en: 'Open menu' },
  'header.menu.close': { pt: 'Fechar menu', en: 'Close menu' },
  'header.lang.label': { pt: 'Idioma', en: 'Language' },
  'header.lang.pt': { pt: 'PT', en: 'PT' },
  'header.lang.en': { pt: 'EN', en: 'EN' },

  'home.subtitle': {
    pt: 'Portfólio — projetos, experiências e contato.',
    en: 'Portfolio — projects, experience, and contact.',
  },

  'about.title': { pt: 'Sobre mim', en: 'About me' },
  'about.bio': {
    pt: 'Desenvolvedor com experiência em desenvolvimento front-end e mobile, com sólidos conhecimentos em Flutter, React, JavaScript, Node.js e PostgreSQL. Bacharelado em Engenharia de Software no Centro Universitário da Grande Dourados.',
    en: 'Developer with experience in front-end and mobile development, with strong skills in Flutter, React, JavaScript, Node.js, and PostgreSQL. Bachelor in Software Engineering at Centro Universitário da Grande Dourados.',
  },
  'about.photo.alt': {
    pt: 'Foto de perfil de Lucas Rocha',
    en: 'Profile photo of Lucas Rocha',
  },
  'about.viewProjects': { pt: 'Ver projetos', en: 'View projects' },
  'about.contact': { pt: 'Entrar em contato', en: 'Get in touch' },

  'projects.title': { pt: 'Projetos', en: 'Projects' },
  'projects.subtitle': {
    pt: 'Alguns trabalhos recentes desenvolvidos para web e mobile.',
    en: 'Some recent web and mobile projects.',
  },
  'projects.cta.demo': { pt: 'Ver demo', en: 'View demo' },
  'projects.cta.terms': { pt: 'Termos de uso', en: 'Terms of use' },
  'projects.disabled': { pt: 'Indisponível', en: 'Unavailable' },

  'contact.title': { pt: 'Contato', en: 'Contact' },
  'contact.lead': {
    pt: 'Precisa de soluções para seu negocio mobile ou web? Entre em contato',
    en: 'Need solutions for your mobile or web business? Get in touch.',
  },
  'contact.sublead': {
    pt: 'Me chame e vamos conversar sobre o que você precisa construir.',
    en: 'Let’s talk about what you need to build.',
  },
  'contact.name': { pt: 'Nome', en: 'Name' },
  'contact.email': { pt: 'E-mail', en: 'Email' },
  'contact.message': { pt: 'Mensagem', en: 'Message' },
  'contact.name.placeholder': { pt: 'Seu nome', en: 'Your name' },
  'contact.email.placeholder': { pt: 'voce@exemplo.com', en: 'you@example.com' },
  'contact.message.placeholder': {
    pt: 'Como posso te ajudar?',
    en: 'How can I help?',
  },
  'contact.submit': { pt: 'Enviar mensagem', en: 'Send message' },
  'contact.sending': { pt: 'Enviando…', en: 'Sending…' },
  'contact.sent': {
    pt: 'Mensagem enviada com sucesso!',
    en: 'Message sent successfully!',
  },
  'contact.social': {
    pt: 'Prefere falar por redes? Me encontre aqui:',
    en: 'Prefer social media? Find me here:',
  },
  'contact.error.config': {
    pt: 'EmailJS não configurado. Defina VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY e VITE_EMAILJS_TO_EMAIL.',
    en: 'EmailJS not configured. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY, and VITE_EMAILJS_TO_EMAIL.',
  },
  'contact.error.limit': {
    pt: 'Limite diário atingido: você só pode enviar 3 mensagens por dia com este e-mail. Tente novamente amanhã.',
    en: 'Daily limit reached: you can only send 3 messages per day with this email. Try again tomorrow.',
  },
  'contact.error.generic': {
    pt: 'Falha ao enviar. Tente novamente.',
    en: 'Failed to send. Please try again.',
  },
  'contact.emailjs.hint.prefix': {
    pt: 'Configure o EmailJS (incluindo ',
    en: 'Configure EmailJS (including ',
  },
  'contact.emailjs.hint.suffix': {
    pt: ') para habilitar o envio.',
    en: ') to enable sending.',
  },

  'footer.rights': {
    pt: 'Todos os direitos reservados.',
    en: 'All rights reserved.',
  },
  'footer.backTop': { pt: 'Voltar ao topo', en: 'Back to top' },

  'terms.back': { pt: 'Voltar para o portfolio', en: 'Back to the portfolio' },
  'terms.title': { pt: 'Termos de Uso - Smart Park', en: 'Terms of Use - Smart Park' },
  'terms.updated': { pt: 'Ultima atualizacao: 28/01/2026', en: 'Last updated: 01/28/2026' },
  'terms.intro': {
    pt: 'Estes termos descrevem como voce pode usar o aplicativo Smart Park e as responsabilidades relacionadas ao sistema de gerenciamento integrado ao Supabase.',
    en: 'These terms describe how you can use the Smart Park application and the responsibilities related to the management system integrated with Supabase.',
  },
  'terms.account': { pt: 'Dados de conta', en: 'Account data' },
  'terms.account.item1': {
    pt: 'Forneca informacoes precisas de conta e empresa.',
    en: 'Provide accurate account and company information.',
  },
  'terms.account.item2': {
    pt: 'Mantenha suas credenciais de login seguras.',
    en: 'Keep your login credentials secure.',
  },
  'terms.account.item3': {
    pt: 'Avise caso suspeite de acesso nao autorizado.',
    en: 'Notify us if you suspect unauthorized access.',
  },
  'terms.management': { pt: 'Gestao de servicos', en: 'Service management' },
  'terms.management.item1': {
    pt: 'Use o app para cadastrar clientes, veiculos e servicos.',
    en: 'Use the app to register clients, vehicles, and services.',
  },
  'terms.management.item2': {
    pt: 'Mantenha informacoes de agendamento atualizadas e corretas.',
    en: 'Keep scheduling information updated and accurate.',
  },
  'terms.management.item3': {
    pt: 'Use as configuracoes de impressao para gerar cupons de servico.',
    en: 'Use the print settings to generate service coupons.',
  },
  'terms.availability': { pt: 'Disponibilidade', en: 'Availability' },
  'terms.availability.text': {
    pt: 'Buscamos manter o app disponivel, mas nao garantimos funcionamento ininterrupto devido a manutencoes ou falhas tecnicas.',
    en: 'We strive to keep the app available, but we do not guarantee uninterrupted service due to maintenance or technical issues.',
  },
  'terms.privacy': { pt: 'Privacidade', en: 'Privacy' },
  'terms.privacy.text': {
    pt: 'Os dados sao armazenados com seguranca no Supabase e usados apenas para entregar as funcionalidades do app. Entre em contato se precisar atualizar ou excluir seus dados.',
    en: 'Data is stored securely in Supabase and used only to deliver app features. Please contact us if you need to update or delete your data.',
  },
  'terms.contact': { pt: 'Contato', en: 'Contact' },
  'terms.contact.text': {
    pt: 'Em caso de duvidas, fale conosco em',
    en: 'Questions? Reach out at',
  },
}

type I18nState = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: keyof typeof STRINGS) => string
}

const I18nContext = createContext<I18nState | null>(null)

const STORAGE_KEY = 'portfolio_lang_v1'

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('pt')

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as Lang | null
    if (stored === 'pt' || stored === 'en') setLangState(stored)
  }, [])

  const setLang = (next: Lang) => {
    setLangState(next)
    localStorage.setItem(STORAGE_KEY, next)
  }

  const value = useMemo<I18nState>(() => {
    const t = (key: keyof typeof STRINGS) => STRINGS[key][lang]
    return { lang, setLang, t }
  }, [lang])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
