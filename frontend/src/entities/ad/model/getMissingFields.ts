import type {ItemUpdateIn} from "@/entities/ad/model/types.ts";
import {categoryConfig} from "@/entities/ad/model/category-config.ts";

export const getMissingFields = (ad: ItemUpdateIn) => {
  const params = ad.params  as Record<string, string | number | undefined>


  return Object.entries(categoryConfig[ad.category].fields)
    .filter(([key]) => !params[key])
    .map(([, value]) => value.label);
};