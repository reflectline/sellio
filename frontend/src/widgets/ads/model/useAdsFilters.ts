import type {Categories} from "@/entities/ad/model/types.ts";
import {useSearchParams} from "react-router-dom";
import {START_PAGE} from "@/features/ads/model/constants.ts";



export const useAdsFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams()


  const q = searchParams.get('q') ?? ''
  const categories = (searchParams.get('categories')?.split(',') ?? []) as Categories[]
  const needsRevision = searchParams.get('needsRevision') === 'true'

  const searchFilter = (value: string) => {
    const params = new URLSearchParams(searchParams)
    if (value) {

      params.set('q', value)
    } else {
      params.delete('q')
    }

    if (START_PAGE !== 1) {
      params.set('page', String(START_PAGE))
    }else {
      params.delete('page')
    }

    setSearchParams(params)
  }

  const changeFilter = (value: Categories, checked: boolean) => {
    const params = new URLSearchParams(searchParams)
    const next = checked ? [...categories, value] : categories.filter(category => category !== value)
    if (next.length) {
      params.set('categories', next.join(','))
    } else {
      params.delete('categories')
    }
    params.set('page', String(START_PAGE))
    setSearchParams(params)
  }

  const toggleNeedsRevisionFilter = (value: boolean) => {
    const params = new URLSearchParams(searchParams)
    if (value) {
      params.set('needsRevision', 'true')
    } else {
      params.delete('needsRevision')
    }
    params.set('page', String(START_PAGE))
    setSearchParams(params)
  }

  const clearFilters = () => {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.delete('categories')
    nextParams.delete('needsRevision')
    nextParams.delete('page')
    setSearchParams(nextParams)
  }


  return {
    q,
    categories,
    needsRevision,
    searchFilter,
    changeFilter,
    toggleNeedsRevisionFilter,
    clearFilters,
  }
}