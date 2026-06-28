import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {adsApi} from "@/entities/ad/api/ads.api.ts";
import type { GetAdsParams, ItemUpdateOut } from '@/entities/ad/model/types.ts'

export const useGetAds = (apiParams: GetAdsParams)=>{
  return useQuery({
    queryKey: ['ads', 'list', apiParams],
    queryFn: async () => {
      const { data } = await adsApi.getAds(apiParams);
      return data

    },
    placeholderData: keepPreviousData,
  })
}

export const useGetAd = (id: number)=>{
  return useQuery({
    queryKey: ['ads','detail', id],
    queryFn: async () => {
      const { data } = await adsApi.getAd(id);
      return data
    },
  })
}


export const useUpdateAd = ()=>{
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({id, data}: { id: number, data: ItemUpdateOut })=> adsApi.updateAd(id, data),
    onSuccess: (_, variables) => {
      void queryClient.invalidateQueries({queryKey: ['ads', 'list']})
      void queryClient.invalidateQueries({queryKey: ['ads', 'detail', variables.id]})
    },
    onError: (error) => {
      console.error('Ошибка при обновлении объявления:', error);
    },
})


}