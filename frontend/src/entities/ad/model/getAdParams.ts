import type {ItemUpdateIn} from "@/entities/ad/model/types.ts";
import {categoryConfig} from "@/entities/ad/model/category-config.ts";

export const getAdParams = (ad: ItemUpdateIn) => {
  const fields = categoryConfig[ad.category].fields

  return Object.entries(ad.params).map(([key, value]) => {
    const config = fields[key as keyof typeof fields] as {
      label: string
      options?: Record<string, string>
    }

    return {
      label: config.label,
      value: typeof value === "string" ? config.options?.[value] ?? value : value,
    }
  })
}