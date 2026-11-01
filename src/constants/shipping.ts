// =====================================================
// PLAZOS DE ENVÍO (días hábiles)
// Se muestran en /envios y van en el JSON-LD de las fichas
// (shippingDetails). Si cambian, cambian en los dos lados.
// El costo no se declara: Chilenvíos cotiza por comuna.
// =====================================================

// Desde que se paga hasta que se entrega a Chilenvíos
export const HANDLING_DAYS = { min: 1, max: 3 } as const;

// Desde el despacho hasta la entrega (todo Chile)
export const TRANSIT_DAYS = { min: 1, max: 7 } as const;
