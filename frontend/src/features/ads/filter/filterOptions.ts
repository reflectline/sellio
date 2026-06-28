import type {Categories} from "@/entities/ad/model/types.ts";

export const filterOptions:  { label: string; value: Categories }[] = [
  {
    label: 'Авто',
    value: 'auto',
  },
  {
    label: 'Электроника',
    value: 'electronics',
  },
  {
    label: 'Недвижимость',
    value: 'real_estate',
  },
] as const