import {
    Box,
    CreditCard,
    Layers3,
    Swords,
} from "lucide-react";

import {
    Link,
} from "react-router-dom";

const catalogSections = [
    {
        name: "Juegos",
        description:
            "Gestiona los TCG disponibles en NetRunner.",
        path:
            "/admin/catalogo/juegos",
        icon:
            Swords,
    },
    {
        name: "Sets",
        description:
            "Gestiona expansiones y colecciones de cada juego.",
        path:
            "/admin/catalogo/sets",
        icon:
            Layers3,
    },
    {
        name: "Cartas",
        description:
            "Gestiona las cartas pertenecientes a cada set.",
        path:
            "/admin/catalogo/cartas",
        icon:
            CreditCard,
    },
    {
        name: "Sellados",
        description:
            "Gestiona ETB, booster boxes, decks y otros productos.",
        path:
            "/admin/catalogo/sellados",
        icon:
            Box,
    },
];

export const AdminCatalogPage =
    () => {
        return (
            <section>

                <div className="mb-8">

                    <p className="text-xs font-black uppercase tracking-[0.2em] text-yellow-400">
                        Administración
                    </p>

                    <h1 className="mt-2 text-3xl font-black uppercase">
                        Catálogo
                    </h1>

                    <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-500">
                        Administra la información
                        base que posteriormente se
                        utiliza para crear productos
                        vendibles.
                    </p>

                </div>

                <div className="grid gap-5 md:grid-cols-2">

                    {catalogSections.map(
                        ({
                            name,
                            description,
                            path,
                            icon:
                                Icon,
                        }) => (
                            <Link
                                key={
                                    path
                                }
                                to={
                                    path
                                }
                                className="group border border-white/10 bg-[#101416] p-6 transition-colors hover:border-yellow-400/40"
                            >

                                <Icon
                                    size={22}
                                    className="text-yellow-400"
                                />

                                <h2 className="mt-5 text-lg font-black uppercase text-white">
                                    {
                                        name
                                    }
                                </h2>

                                <p className="mt-3 text-sm leading-6 text-gray-600">
                                    {
                                        description
                                    }
                                </p>

                                <p className="mt-5 text-[10px] font-black uppercase tracking-wider text-yellow-400">
                                    Administrar →
                                </p>

                            </Link>
                        )
                    )}

                </div>

            </section>
        );
    };