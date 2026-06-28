import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select.tsx'
import type { Categories } from '@/entities/ad/model/types.ts'
import { categoryConfig } from '@/entities/ad/model/category-config.ts'

type SelectedCategoryType = {
  currentCategory: Categories
  onValueChange: (value: Categories) => void
}

export const SelectedCategory = (props: SelectedCategoryType) => {
  const { currentCategory, onValueChange } = props

  const categoryOptions = Object.entries(categoryConfig).map(([key, value]) => ({
    field: key as Categories,
    label: value.label,
  }))

  return (
    <section className={'flex flex-col w-full gap-[18px]'}>

      <div className={'flex flex-col w-full gap-2'}>
        <span className={'text-[16px] font-[600]'}>Категория</span>
        <Select value={currentCategory} onValueChange={onValueChange}>
          <SelectTrigger className={'w-[256px]'}>
            <SelectValue placeholder={'Выберите категорию'} />
          </SelectTrigger>
          <SelectContent  position="popper"  align="start">
            <SelectGroup>
              {categoryOptions.map((item) => (
                <SelectItem  key={item.field} value={item.field}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className={'flex w-full h-[1px] bg-chart-2'} />
    </section>
  )
}
