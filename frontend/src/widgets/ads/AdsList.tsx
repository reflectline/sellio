import { cn } from '@/shared/lib/utils.ts'
import { AdCard } from '@/entities/ad/ui/AdCard.tsx'
import { AdsPagination } from '@/features/ads/pagination/AdsPagination.tsx'
import type { ItemsGetOut } from '@/entities/ad/model/types.ts'
import { useAdsParams } from '@/widgets/ads/model/useAdsParams.ts'
import { useAdsPagination } from '@/widgets/ads/model/useAdsPagination.ts'

type AdsListType = {
  allAds: ItemsGetOut

  totalAds: number

};
export const AdsList = ({allAds, totalAds}: AdsListType) => {
  const { ui } = useAdsParams()
  const { limit } = useAdsPagination()
  const totalPages = Math.max(1, Math.ceil(totalAds / limit))




  return (
    <div className="flex-1">
      <div
        className={cn(
          'grid flex-1 gap-3',
          ui.view === 'grid' ? 'grid-cols-[repeat(5,minmax(200px,1fr))]' : 'grid-cols-1',
        )}
      >
        {allAds.items.map((ad) => (
          <AdCard key={ad.id} ad={ad} view={ui.view} />
        ))}
      </div>

      {allAds.items.length === 0 && (
        <div className={'flex justify-center p-[275px]'}>
          <span>Таких объявлений ещё нет</span>
        </div>
      )}

      <div className={'py-4'}>
        <AdsPagination totalPages={totalPages} />
      </div>
    </div>
  )
}