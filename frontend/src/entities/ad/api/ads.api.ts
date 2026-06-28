import {instance} from "@/shared/api/instance.ts";
import type { GetAdsParams, ItemsGetOut, ItemUpdateIn, ItemUpdateOut } from '@/entities/ad/model/types.ts'
import {prepareParams} from "@/shared/api/lib/prepareParams.ts";


export const adsApi = {

  getAds(apiParams: GetAdsParams) {
    return instance.get<ItemsGetOut>('/items', { params: prepareParams(apiParams) });
  },

  getAd(id: number) {
    return instance.get<ItemUpdateIn>(`/items/${id}`)
  },

  updateAd(id: number, data: ItemUpdateOut) {
    return instance.put<ItemUpdateIn>(`/items/${id}`, data)
  }

}