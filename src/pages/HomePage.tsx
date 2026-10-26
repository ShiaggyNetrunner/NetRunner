import { Banner } from "../components/home/Banner";
import { ProductGrid } from "../components/home/ProductGrid";
import { Brands } from "../components/home/Brands";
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

            <Brands />

            <FeatureGrid />

            <Newsletter />
        </div>
    );
};
