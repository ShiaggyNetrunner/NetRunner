import { Banner } from "../components/home/Banner";
import { ProductGrid } from "../components/home/ProductGrid";
import {
    GameExpansions,
    pokemonLocalCovers,
} from "../components/home/GameExpansions";
import { FeatureGrid } from "../components/home/FeatureGrid";
import { Newsletter } from "../components/home/Newsletter";

// ==========================================
// HOME
// Contenedor de las secciones, todas a ancho completo
// sobre el fondo #07070d. Cada sección maneja su propio
// max-w-[1600px] interno.
// ==========================================

export const HomePage = () => {
    return (
        <div className="flex w-full flex-1 flex-col bg-[#07070d]">
            <Banner />

            <ProductGrid title="Productos destacados" />

            <GameExpansions
                gameName="cyberpunk%"
                title="Cyberpunk TCG"
                accent="cyan"
                description="Las expansiones más recientes de Night City para armar tu mazo y salir a la calle"
            />

            <GameExpansions
                gameName="pok%mon"
                title="Pokémon TCG"
                localCovers={pokemonLocalCovers}
            />

            <FeatureGrid />

            <Newsletter />
        </div>
    );
};
