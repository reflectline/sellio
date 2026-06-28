import { selectFields } from '@/entities/edit/model/constants.ts'
import { SelectFields } from '@/features/edit/select/SelectedFields.tsx'
import { Input } from '@/shared/ui/input.tsx'
import type { editFormSchemaType } from '@/features/edit/lib/edit.schema.ts'
import type { UseFormReturn } from 'react-hook-form'
import type { Categories } from '@/entities/ad/model/types.ts'
import { categoryConfig } from '@/entities/ad/model/category-config.ts'

type CharacteristicsFieldsType = {
  form: UseFormReturn<editFormSchemaType>
  currentCategory: Categories
}

export const CharacteristicsFields = ({ form, currentCategory }: CharacteristicsFieldsType) => {
  const characteristicsFields = Object.entries(categoryConfig[currentCategory].fields).map(([key, value]) => ({
    field: key,
    label: value.label,
    type: value.type,
  }))

  const params = form.watch('params')
  const convertValue = (type: 'input' | 'number' | 'select', value: string | number | undefined,) => {
    if (value === '' || value === undefined) return undefined;
    if (type !== 'number') return value;
    const numberValue = Number(String(value).replace(',', '.'));
    return Number.isNaN(numberValue) ? undefined : numberValue;
  };


  return (
    <div className={'flex flex-col gap-[18px] '}>
      <div className={'flex flex-col gap-2 '}>
        <span className={'text-[16px] font-[600]'}>Характеристики</span>
        {characteristicsFields.map((item) => {
          const isInputEmpty =
            params?.[item.field] === undefined ||
            params?.[item.field] === "";

          return (
            <div key={item.field} className={'flex flex-col gap-2 w-[456px] '}>
              <span className={'text-[14px]'}>{item.label}</span>

              {item.field in selectFields[currentCategory] ? (
                <SelectFields currentCategory={currentCategory} form={form} field={item.field} />
              ) : (
                <Input
                  type="text"
                  inputMode={item.type === 'number' ? 'decimal' : 'text'}
                  className={isInputEmpty ? ' border-chart-4' : ''}
                  {...form.register(`params.${item.field}`, {
                    onChange: item.type === 'number' ? (e) => {e.target.value = e.target.value.replace(/[^\d,.]/g, '')} : undefined,
                    setValueAs: (value) => convertValue(item.type, value)
                  })
                }
                />
              )}
            </div>
          )
        })}
      </div>

      <div className={'flex w-full h-[1px] bg-chart-2'} />
    </div>
  )
}
