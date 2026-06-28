import { AdsSearch } from '@/features/ads/toolbar/AdsSearch.tsx'
import { AdsViewSwitch } from '@/features/ads/toolbar/AdsViewSwitch.tsx'
import { AdsSort } from '@/features/ads/sort/AdsSort.tsx'

export const AdsToolbar = () => {
  return (
    <div className="flex flex-row justify-between gap-6 bg-white p-3 rounded-[8px]">
      <AdsSearch />
      <div className="flex flex-row justify-between gap-4 h-8">
        <AdsViewSwitch />
        <AdsSort />
      </div>
    </div>
  )
}
