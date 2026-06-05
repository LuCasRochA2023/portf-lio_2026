
import { Route, Routes } from 'react-router-dom'
import Header from './header'
import About from './about'
import Projects from './projects'
import Contact from './contact'
import Footer from './footer'
import TermsOfUseSmartPark from './privacy-policy/smart-park-terms'
import { useI18n } from './i18n'

function Home() {
  const { t } = useI18n()

  return (
    <div className="min-h-dvh bg-zinc-950 text-zinc-50">
      <Header />

      <main id="conteudo" className="mx-auto max-w-6xl px-4 py-10">
        <section id="inicio" className="scroll-mt-24">
          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Lucas Rocha
          </h1>
          <p className="mt-3 max-w-2xl text-pretty text-zinc-300">
            {t('home.subtitle')}
          </p>
        </section>

        <div className="mt-12 grid gap-16">
          <About />

          <Projects />

          <Contact />
        </div>
      </main>

      <Footer />
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/terms-of-use-smart-park"
        element={<TermsOfUseSmartPark />}
      />
    </Routes>
  )
}

export default App
