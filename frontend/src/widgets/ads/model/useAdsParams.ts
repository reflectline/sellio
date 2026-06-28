
import {useAdsSort} from "@/widgets/ads/model/useAdsSort.ts";
import {useAdsFilters} from "@/widgets/ads/model/useAdsFilters.ts";
import {useAdsPagination} from "@/widgets/ads/model/useAdsPagination.ts";
import {useAdsView} from "@/widgets/ads/model/useAdsView.ts";

export const useAdsParams = () => {

  const sort = useAdsSort();
  const filters = useAdsFilters();
  const pagination = useAdsPagination()
  const view = useAdsView();

  return {
    apiParams: {
        q: filters.q,
        sortColumn: sort.sortColumn,
        sortDirection: sort.sortDirection,
        needsRevision: filters.needsRevision,
        categories: filters.categories,
        limit: pagination.limit,
        skip: pagination.skip,
    },

    ui: {
      view: view.view,
      page: pagination.currentPage,
      setPage: pagination.setPage,
    },
  };
};