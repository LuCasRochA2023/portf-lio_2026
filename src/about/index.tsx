import { useState } from 'react'

const PHOTO_SRC = '/lucas-rocha.jpg'

export function About() {
  const [photoOk, setPhotoOk] = useState(true)

  return (
    <section id="sobre" className="scroll-mt-24">
      <div className="grid items-start gap-10 md:grid-cols-[240px_1fr]">
        <div className="mx-auto md:mx-0">
          <div className="relative size-56">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sky-400/25 via-white/10 to-fuchsia-400/20 blur-xl" />
            <div className="relative size-56 overflow-hidden rounded-full bg-white/5 ring-1 ring-white/10">
              {photoOk ? (
                <img
                  src={PHOTO_SRC}
                  alt="Foto de perfil de Lucas Rocha"
                  className="h-full w-full object-cover"
                  loading="lazy"
                  onError={() => setPhotoOk(false)}
                />
              ) : (
                <div className="grid h-full w-full place-items-center">
                  <div className="text-center">
                    <div className="text-4xl font-semibold tracking-tight text-zinc-100">
                      LR
                    </div>
                    <div className="mt-1 text-sm text-zinc-400">Lucas Rocha</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-balance text-2xl font-semibold tracking-tight">
            Sobre mim
          </h2>
          <p className="mt-3 max-w-2xl text-pretty text-zinc-300">
        Desenvolvedor com experiência em desenvolvimento front-end e mobile,
        com sólidos conhecimentos em Flutter, React, JavaScript, Node.js e PostgreSQL. Bacharelado em Engenharia de Software no Centro Universitário da Grande Dourados.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {[
              'React',
              'TypeScript',
              'Tailwind',
              'UI/UX',
              'Acessibilidade',
              'Performance',
              'Java',
              'Nodejs'
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200 ring-1 ring-white/10"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projetos"
              className="inline-flex items-center justify-center rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-sky-400"
            >
              Ver projetos
            </a>
            <a
              href="#contato"
              className="inline-flex items-center justify-center rounded-lg bg-white/5 px-4 py-2 text-sm font-semibold text-zinc-50 ring-1 ring-white/10 transition hover:bg-white/10"
            >
              Entrar em contato
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

