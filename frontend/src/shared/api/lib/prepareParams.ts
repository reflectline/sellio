import type {GetAdsParams} from "@/entities/ad/model/types.ts";

export const prepareParams = (apiParams: GetAdsParams) => {
  return {
    q: apiParams.q,
    sortColumn: apiParams.sortColumn,
    sortDirection: apiParams.sortDirection,
    categories: apiParams.categories?.join(','),
    needsRevision: apiParams.needsRevision,
    limit: apiParams.limit,
    skip: apiParams.skip,
  }
}