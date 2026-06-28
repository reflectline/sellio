import { CircleAlert } from 'lucide-react'
import { getMissingFields } from '@/entities/ad/model/getMissingFields.ts'
import type { ItemUpdateIn } from '@/entities/ad/model/types.ts'

type AsWarningType = {
  ad: ItemUpdateIn
}


export const AdWarning = ({ ad }: AsWarningType) => {
  const missingFields = getMissingFields(ad)
  const isNeedEdit = missingFields.length > 0

  return (
    <>
      {isNeedEdit && (
        <div className={'flex  gap-4 w-[512px]  bg-chart-3 shadow-md  py-4 px-4 '}>
          <CircleAlert size={20} className={' text-chart-4'} />
          <div className={'flex flex-col gap-1'}>
            <span className={'text-[16px] font-[600]'}>Требуются доработки </span>
            <div>
              <span> У объявления не заполнены поля:</span>
              <ul className=" text-[14px]  list-disc pl-6 list-outside">
                {missingFields.map((field) => (
                  <li key={field}>{field}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  )
}