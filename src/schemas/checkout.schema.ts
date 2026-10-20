import { z } from "zod";

export const checkoutSchema =
    z.object({
        addressId: z
            .string()
            .uuid(
                "Selecciona una dirección de despacho"
            ),

        shippingOptionId: z
            .string()
            .min(
                1,
                "Selecciona un método de envío"
            ),
    });

export type CheckoutFormData =
    z.infer<
        typeof checkoutSchema
    >;