import { Button } from '@/shared/ui/button.tsx'
import { PenLine } from 'lucide-react'
import { formatDate } from '@/shared/lib/formatDate.ts'
import { useNavigate } from 'react-router-dom'
import type { ItemUpdateIn } from '@/entities/ad/model/types.ts'

type AdHeaderType = {
  ad: ItemUpdateIn
};
export const AdHeader = ({ad}: AdHeaderType) => {
  const navigate = useNavigate()
  const isEditingAd = ad.createdAt !== ad.updatedAt

  return (
    <div className="flex flex-col  gap-4">
      <div className="flex w-full justify-between text-[30px] font-bold leading-[26px] ">
        <h2>{ad.title}</h2>
        <h2>{`${ad.price.toLocaleString()} ₽`}</h2>
      </div>

      <div className="flex w-full justify-between text-[30px] ">
        <div className="flex items-start">
          <Button
            className={'bg-blue hover:bg-blue-acc py-[19px] mt-[2px] px-[16px] text-[16px]'}
            onClick={() => navigate(`/ads/${ad.id}/edit`)}
          >
            Редактировать <PenLine />
          </Button>
        </div>
        <div className={'flex flex-col  justify-start items-end text-[16px]  text-chart-1'}>
          <span>{`Опубликовано: ${formatDate(ad.createdAt)}`}</span>
          {isEditingAd && <span>{`Отредактировано: ${formatDate(ad.updatedAt)}`}</span>}
        </div>
      </div>
    </div>
  )
}