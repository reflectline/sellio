import { useGetAd } from '@/entities/ad/api/ads.queries.ts'
import { useParams } from 'react-router-dom'
import {ErrorPage} from "@/pages/error/ErrorPage.tsx";
import { Loader } from '@/shared/ui/loader.tsx'
import { AdHeader } from '@/widgets/ad/AdHeader.tsx'
import { AdPicture } from '@/widgets/ad/AdPicture.tsx'
import { AdWarning } from '@/widgets/ad/AdWarning.tsx'
import { AdParams } from '@/widgets/ad/AdParams.tsx'
import { AdDescription } from '@/widgets/ad/AdDescription.tsx'


export const AdPage = () => {
  const { id = '' } = useParams<{ id: string }>()
  const { data: ad, isLoading: isLoadingAd } = useGetAd(+id)


  if (isLoadingAd) return  <Loader/>
  if (!ad) return <ErrorPage />


  return (
    <section className={'flex w-screen h-screen bg-white'}>
      <div className="mx-auto flex flex-col min-h-screen w-full max-w-[1400px] px-8 pt-8 bg-white gap-8">

        <AdHeader ad={ad}/>

        <div className="w-full h-[1px] bg-chart-2 " />

        <div className="flex gap-8">
          <AdPicture/>
          <div className="flex flex-col gap-9">
            <AdWarning ad={ad}/>
            <AdParams ad={ad}/>
          </div>
        </div>

        <div className="flex flex-col w-[480px] gap-4">
          <AdDescription description={ad.description}/>
        </div>


      </div>
    </section>
  )
}
