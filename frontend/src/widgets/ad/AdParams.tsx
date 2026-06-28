import { getAdParams } from '@/entities/ad/model/getAdParams.ts'
import type { ItemUpdateIn } from '@/entities/ad/model/types.ts'

type AdParamsType = {
  ad: ItemUpdateIn
}


export const AdParams = ({ ad }: AdParamsType) => {
  const adParams = getAdParams(ad)


  return (
    <div className="flex flex-col gap-4">
      <span className={'text-[22px] font-bold'}>Характеристики</span>

      <div className="flex flex-col gap-1">
        {adParams.map(({ label, value }) => (
          <div className="grid grid-cols-[140px_1fr] gap-5 text-[16px]" key={label}>
            <span className="text-[16px] text-muted font-medium">{label}</span>
            <span className="text-[16px] ">{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}