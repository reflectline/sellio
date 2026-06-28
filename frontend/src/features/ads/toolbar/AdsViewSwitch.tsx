import {Button} from "@/shared/ui/button.tsx";
import { Grid2x2, TableOfContents } from 'lucide-react'
import type {View} from "@/entities/ad/model/types.ts";
import {useAdsView} from "@/widgets/ads/model/useAdsView.ts";

export const AdsViewSwitch = () => {

  const { searchParams, setSearchParams, view } = useAdsView()

  const switchHandler = (value?: View ) => {
    const params = new URLSearchParams(searchParams)
    if (value) params.set('view', value)
    setSearchParams(params)
  }


  return (
    <div className='flex items-center bg-background rounded-[8px]' >
      <Button variant={'outline'} className='border-none hover:bg-transparent h-auto' onClick={() => switchHandler('grid')}>
        <Grid2x2 className={view ==='grid'?'text-blue-500':''}/>
      </Button>
      <div className='flex h-[80%] w-[1px] bg-white'/>
      <Button variant={'outline'} className='border-none hover:bg-transparent h-auto' onClick={() => switchHandler('list')}>
        <TableOfContents className={view ==='list'?'text-blue-500':''}/>
      </Button>
    </div>
  )
}