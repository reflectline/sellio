import {useSearchParams} from "react-router-dom";
import { LIMIT, START_PAGE } from '@/features/ads/model/constants.ts'



export const useAdsPagination = () => {
  const [searchParams, setSearchParams] = useSearchParams();


  const currentPage = Number(searchParams.get("page") ?? START_PAGE);
  const setPage = (page: number) => {
    const params = new URLSearchParams(searchParams);

    if (page > 1) {
      params.set('page', String(page))
    } else {
      params.delete('page')
    }
    setSearchParams(params);
  };
  const limit = Number(searchParams.get("limit") ?? LIMIT);




  return {
    currentPage: currentPage,
    limit,
    skip: (currentPage - 1) * limit,
    setPage,
  };
}