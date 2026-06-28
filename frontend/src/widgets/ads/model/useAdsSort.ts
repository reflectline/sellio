import type { SortColumn, SortDirection } from '@/entities/ad/model/types.ts'
import {useSearchParams} from "react-router-dom";

export const useAdsSort = () => {
  const [searchParams, setSearchParams] = useSearchParams()


  return {
    searchParams,
    setSearchParams,
    sortColumn: searchParams.get('sortColumn') as SortColumn,
    sortDirection:  searchParams.get('sortDirection') as SortDirection,
  }
}