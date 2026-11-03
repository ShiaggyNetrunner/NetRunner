// Color del stock: rojo sin stock, amarillo con 3 o menos
export const stockColor = (stock: number) =>
    stock === 0
        ? "text-[#ff2a6d]"
        : stock <= 3
          ? "text-[#fcee0a]"
          : "text-white";
