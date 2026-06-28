import { useMutation,  } from '@tanstack/react-query'

import {aiApi} from "@/features/ai-assistant/api/ ai.api.ts";

export const useGeneratePrice = () => {

  return useMutation({

    mutationFn: (prompt: string) => aiApi.getPrice(prompt),
    onError: (error) => {
      console.error('Ошибка при получении цены:', error);
    },
  })
}
export const useGenerateDescription = () => {

  return useMutation({

    mutationFn: (prompt: string) => aiApi.getDescription(prompt),
    onError: (error) => {
      console.error('Ошибка при получении описания:', error);
    },
  })
}



