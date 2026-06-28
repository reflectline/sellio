import type {Categories} from "@/entities/ad/model/types.ts";
import {categoryConfig} from "@/entities/ad/model/category-config.ts";

export const getCategoryEmptyParams = (category: Categories) => {
  return Object.fromEntries(
    Object.entries(categoryConfig[category].fields)
      .map(([key, config]) => [key, config.type === "number"
        ? undefined
        : ""
      ])
  )
}