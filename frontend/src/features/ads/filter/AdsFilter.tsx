import { Button } from '@/shared/ui/button.tsx'
import { Checkbox } from '@/shared/ui/checkbox.tsx'
import { Switch } from '@/shared/ui/switch.tsx'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/shared/ui/accordion.tsx'
import { filterOptions } from '@/features/ads/filter/filterOptions.ts'
import { useAdsFilters } from '@/widgets/ads/model/useAdsFilters.ts'

export const AdsFilter = () => {
  const {
    categories = [],
    needsRevision,
    clearFilters,
    changeFilter,
    toggleNeedsRevisionFilter
  } = useAdsFilters()

  return (
    <div className={'flex flex-col gap-[10px]'}>
      <div className={'flex flex-col gap-[10px] w-[256px]  p-4  bg-white rounded-[8px]'}>
        <span className={'text-base font-medium'}>Фильтры</span>

        <Accordion type="single" collapsible={true}>
          <AccordionItem value="categories">
            <AccordionTrigger>Категории</AccordionTrigger>

            <AccordionContent>
              <div className="flex flex-col gap-3">
                {filterOptions.map((option) => {
                  const checked = categories.includes(option.value) ?? false

                  return (
                    <label key={option.value} className="flex items-center gap-2">
                      <Checkbox
                        checked={checked}
                        onCheckedChange={(checked) => changeFilter(option.value, checked === true)}
                      />
                      {option.label}
                    </label>
                  )
                })}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <div className={'flex h-[1px] bg-background  '} />

        <div className={'flex items-center justify-center'}>
          <span className={'font-bold'}>Только требующие доработок</span>
          <Switch
            id="switch-focus-mode"
            checked={needsRevision}
            onCheckedChange={toggleNeedsRevisionFilter}
            className={'flex items-center'}
          />
        </div>
      </div>

      <div>
        <Button
          variant={'ghost'}
          className={'bg-white w-full h-10 hover:bg-white  text-chart-1'}
          onClick={() => clearFilters()}
        >
          Сбросить фильтр
        </Button>
      </div>
    </div>
  )
}
