import {Input} from "@/shared/ui/input.tsx";
import {Search} from "lucide-react";
import {useAdsFilters} from "@/widgets/ads/model/useAdsFilters.ts";
import { useEffect, useState } from 'react'
import {useDebounce} from "@/shared/hooks/useDebounce.ts";





export const AdsSearch = () => {
  const { q, searchFilter} = useAdsFilters()
  const [inputValue, setInputValue] = useState(q);
  const debouncedValue  = useDebounce(inputValue,  500)

  useEffect(() => {
    searchFilter(debouncedValue)
  }, [debouncedValue]);



  return (
    <div className="flex relative flex-1 items-center">
      <Input
        className="h-8 bg-background"
        placeholder="Найти объявление...."
        value={inputValue}
        onChange={(e) => setInputValue(e.currentTarget.value)}
      />
      <Search size={'14px'} className=" absolute right-[10px] top-1/2 -translate-y-1/2 text-chart-5 shrink-0" />
    </div>
  )
}