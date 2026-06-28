import type { Item } from '@/entities/ad/model/types.ts'
import cover from '@/shared/assets/images/cover.svg'
import { Card, CardHeader, CardTitle } from '@/shared/ui/card.tsx'
import { Dot } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/shared/lib/utils.ts'
import { categoryConfig } from '@/entities/ad/model/category-config.ts'

type AdItemType = {
  ad: Item
  view: 'grid' | 'list'
}

export const AdCard = ({ ad, view }: AdItemType) => {
  const isList = view === 'list'

  return (
    <Link to={`/ads/${ad.id}`} className="w-full">
      <Card className={cn('w-full h-full overflow-hidden border-chart-2 pt-0 gap-0', isList && 'flex-row h-[160px] py-0')}>
        <img src={cover} alt={ad.title} className={cn(
            'object-cover',
            isList ? 'w-[240px] h-full shrink-0 rounded-none' : 'w-full h-[150px] rounded-t-xl',
          )}/>

        <CardHeader className={cn('relative', isList && 'flex-1 justify-start')}>
          <div className={cn(
              'border border-[rgba(217,217,217,1)] rounded-[8px] px-3 py-[2px] w-fit',
              isList ? 'border-0 pt-4  text-chart-1 static mb-2 px-0' : 'absolute -top-3 left-3 bg-white z-20',
            )}>
            {categoryConfig[ad.category].label}
          </div>

          <CardTitle className={cn('line-clamp-1', isList ? 'pt-0' : 'pt-[22px]')}>{ad.title}</CardTitle>

          <span className="pt-[2px] text-[16px] font-bold text-chart-1">{ad.price}</span>

          {ad.needsRevision && (
            <div className="mt-2 flex w-fit items-center rounded-[8px] bg-chart-3 text-chart-4  px-2">
              <Dot className="scale-150" />
              <span>Требует доработок</span>
            </div>
          )}
        </CardHeader>
      </Card>
    </Link>
  )
}
