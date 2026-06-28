import {z} from 'zod'





export const editFormSchema = z.object({
  title: z.string().min(1, "Название должно быть заполнено"),
  price: z.coerce.number("Только цифровые значения").min(1, "Цена должна быть заполнена"),
  description: z.string().optional(),
  params: z.record(z.string(), z.any())
})

export type editFormSchemaType = z.infer<typeof editFormSchema>






