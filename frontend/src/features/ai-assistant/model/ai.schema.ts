import {z} from "zod";

export const aiPriceSchema = z.object({
  title: z.string(),
  recommendedPrice: z.number(),
  prices: z.array(
    z.object({
      min: z.number(),
      max: z.number(),
      condition: z.string(),
    }),
  ),
  reason: z.string(),
});


export const aiDescriptionSchema = z.object({
  recommendedDescription: z.string(),
});

export type AiPrice = z.infer<typeof aiPriceSchema>;
export type AiDescription = z.infer<typeof aiDescriptionSchema>;
