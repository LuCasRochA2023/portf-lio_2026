
import Header from './header'
import About from './about'
import Projects from './projects'
import Contact from './contact'
import Footer from './footer'

function App() {
  return (
    <div className="min-h-dvh bg-zinc-950 text-zinc-50">
      <Header />

      <main id="conteudo" className="mx-auto max-w-6xl px-4 py-10">
        <section id="inicio" className="scroll-mt-24">
          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Lucas Rocha
          </h1>
          <p className="mt-3 max-w-2xl text-pretty text-zinc-300">
            Portfólio — projetos, experiências e contato.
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

export default App
