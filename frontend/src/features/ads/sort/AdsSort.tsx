import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select.tsx'
import {sortOptions} from "@/features/ads/sort/sortOptions.ts";
import {useAdsSort} from "@/widgets/ads/model/useAdsSort.ts";



export const AdsSort = () => {
  const {searchParams, setSearchParams, } = useAdsSort()

  const sortHandler = (value: string) => {
    const params = new URLSearchParams(searchParams)
    const option = sortOptions.find(option => option.value === value)
    if (!option) return;

    params.set('sortColumn', option.sortColumn)
    params.set('sortDirection', option.sortDirection);
    setSearchParams(params);


  }

  return (
    <div className="flex items-center  w-[240px] rounded-[8px] p-1">
      <Select onValueChange={sortHandler}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="По новизне (сначала новые)" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {sortOptions.map(option =>
                <SelectItem  key={option.value} value={option.value}>{option.label}</SelectItem>
            )}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}
