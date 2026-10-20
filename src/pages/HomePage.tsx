import { FeatureGrid } from "../components/home/FeatureGrid";
import { Brands } from "../components/home/Brands";
import { ProductGrid } from "../components/home/ProductGrid";

export const HomePage = () => {
    
    return (
        <>
            <ProductGrid title="Productos destacados"/>
            <Brands />
            <FeatureGrid />
        </>
    );
};