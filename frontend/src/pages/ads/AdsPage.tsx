import { useGetAds } from '@/entities/ad/api/ads.queries.ts'
import { AdsToolbar } from '@/widgets/ads/AdsToolbar.tsx'
import { AdsFilter } from '@/features/ads/filter/AdsFilter.tsx'
import {useAdsParams} from "@/widgets/ads/model/useAdsParams.ts";
import { ErrorPage } from '@/pages/error/ErrorPage.tsx'
import { AdsHeader } from '@/widgets/ads/AdsHeader.tsx'
import { Loader } from '@/shared/ui/loader.tsx'
import { AdsList } from '@/widgets/ads/AdsList.tsx'



export const AdsPage = () => {
  const { apiParams } = useAdsParams()
  const { data: allAds, isLoading: isLoadingAds } = useGetAds(apiParams)

  const totalAds = allAds?.total ?? 0


  if (isLoadingAds) return <Loader/>
  if (!allAds) return <ErrorPage />
  return (
    <section className="mx-auto flex min-h-screen w-full max-w-[1400px] flex-col gap-4 px-8 pt-8 bg-background">
      <AdsHeader total={allAds.total} totalAds={totalAds} />
      <AdsToolbar />

      <div className="flex flex-row gap-6">
        <AdsFilter />
        <AdsList allAds={allAds} totalAds={totalAds}/>
      </div>
    </section>
  )
}
