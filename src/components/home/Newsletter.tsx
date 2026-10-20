export const Newsletter = () => {
    return (
        <section className="relative isolate shrink-0 overflow-hidden border-y border-yellow-400/70 bg-[#080B0D] py-16 text-white sm:py-20">
            {/* Imagen de fondo */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-20"
                style={{
                    backgroundImage: "url(/img/newsletter.jpg)",
                }}
            />  

            {/* Degradado oscuro */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#080B0D] via-[#080B0D]/95 to-[#080B0D]/70" />

            {/* Brillo decorativo */}
            <div className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-yellow-400/10 blur-3xl" />

            {/* Contenido */}
            <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 lg:px-12">
                <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-16">
                    {/* Texto */}
                    <div>
                        <p className="mb-4 inline-flex items-center gap-2 border border-yellow-400/40 bg-yellow-400/5 px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                            <span className="h-2 w-2 animate-pulse bg-yellow-400" />
                            Conéctate a NetRunner
                        </p>

                        <h2 className="mb-5 text-3xl font-black uppercase leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                            No te pierdas la próxima
                            <span className="block text-yellow-400">
                                gran jugada.
                            </span>
                        </h2>

                        <p className="max-w-xl text-sm leading-7 text-gray-300 sm:text-base">
                            Suscríbete a nuestro boletín y recibe novedades,
                            lanzamientos, promociones y noticias de tus juegos
                            de cartas favoritos directamente en tu correo.
                        </p>
                    </div>

                    {/* Formulario */}
                    <div className="border border-yellow-400/30 bg-[#101416]/90 p-6 shadow-[0_0_30px_rgba(250,204,21,0.05)] sm:p-8">
                        <p className="mb-2 text-lg font-bold uppercase tracking-wide">
                            Únete a la comunidad
                        </p>

                        <p className="mb-6 text-sm leading-6 text-gray-400">
                            Recibe información exclusiva de NetRunner.
                        </p>

                        <form
                            className="flex flex-col gap-4"
                            onSubmit={(event) => event.preventDefault()}
                        >
                            <label
                                htmlFor="newsletter-email"
                                className="text-xs font-bold uppercase tracking-wider text-gray-300"
                            >
                                Correo electrónico
                            </label>

                            <input
                                id="newsletter-email"
                                type="email"
                                required
                                autoComplete="email"
                                placeholder="tu@correo.com"
                                className="w-full border border-gray-700 bg-[#080B0D] px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-gray-500 focus:border-yellow-400"
                            />

                            <button
                                type="submit"
                                className="group flex w-full items-center justify-center gap-3 bg-yellow-400 px-5 py-3.5 text-sm font-black uppercase tracking-wider text-black transition-colors duration-200 hover:bg-yellow-300"
                            >
                                Suscribirme
                                <span className="transition-transform duration-200 group-hover:translate-x-1">
                                    →
                                </span>
                            </button>
                        </form>

                        <p className="mt-4 text-xs leading-5 text-gray-500">
                            Sin spam. Solo novedades y contenido que vale la pena.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};