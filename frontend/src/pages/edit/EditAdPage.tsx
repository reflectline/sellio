import { useParams } from 'react-router-dom'
import { useGetAd } from '@/entities/ad/api/ads.queries.ts'
import { Spinner } from '@/shared/ui/spinner.tsx'
import { ErrorPage } from '@/pages/error/ErrorPage.tsx'
import {EditAdForm} from "@/features/edit/ui/EditAdForm.tsx";
import { EditHeader } from '@/widgets/edit/EditHeader.tsx'


export const EditAdPage = () => {
  const { id = '' } = useParams<{ id: string }>()
  const { data: ad, isLoading: isLoadingAd } = useGetAd(+id)


  if (isLoadingAd) return <div className={'flex w-screen h-screen items-center justify-center'}><Spinner /></div>
  if (!ad) return <ErrorPage />


  return (
    <section className={'flex w-full h-full bg-white'}>
      <div className="mx-auto flex flex-col min-h-screen w-full max-w-[1400px] px-8 pt-8 bg-white gap-[18px]">
        <EditHeader/>
        <EditAdForm ad={ad}/>
      </div>
    </section>
  )
}
