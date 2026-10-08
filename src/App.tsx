function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="relative isolate min-h-screen overflow-hidden">
        {/* Luces de fondo */}
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

        {/* Contenido */}
        <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 text-center">
          <div className="mb-6 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 backdrop-blur">
            🃏 TCG Store
          </div>

          <h1 className="text-6xl font-black tracking-tight sm:text-7xl">
            Net<span className="text-purple-400">Runner</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Tu próximo duelo comienza aquí.
            <br />
            Cartas, productos sellados y todo lo necesario
            para llevar tu colección al siguiente nivel.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button className="rounded-xl bg-purple-600 px-6 py-3 font-semibold transition hover:bg-purple-500">
              Explorar colección
            </button>

            <button className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-slate-200 transition hover:bg-white/10">
              Próximamente
            </button>
          </div>

          {/* Tarjetas informativas */}
          <div className="mt-20 grid w-full max-w-4xl gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-left backdrop-blur">
              <div className="mb-4 text-3xl">🃏</div>
              <h2 className="font-bold">Cartas</h2>
              <p className="mt-2 text-sm text-slate-400">
                Cartas individuales y variantes para coleccionistas.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-left backdrop-blur">
              <div className="mb-4 text-3xl">📦</div>
              <h2 className="font-bold">Productos sellados</h2>
              <p className="mt-2 text-sm text-slate-400">
                Booster boxes, ETB, decks y productos especiales.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-left backdrop-blur">
              <div className="mb-4 text-3xl">⚡</div>
              <h2 className="font-bold">La colección crece</h2>
              <p className="mt-2 text-sm text-slate-400">
                Una plataforma pensada para crecer junto a la comunidad TCG.
              </p>
            </div>
          </div>

          <p className="mt-12 text-xs text-slate-600">
            NetRunner · TCG Store
          </p>
        </div>
      </div>
    </main>
  )
}

export default App