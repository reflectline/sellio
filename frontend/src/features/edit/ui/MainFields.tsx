import { Input } from '@/shared/ui/input.tsx'
import type { UseFormReturn } from 'react-hook-form'
import type { editFormSchemaType } from '@/features/edit/lib/edit.schema.ts'
import type { Categories } from '@/entities/ad/model/types.ts'
import { categoryConfig } from '@/entities/ad/model/category-config.ts'
import { cn } from '@/shared/lib/utils.ts'
import {GeneratePriceButton} from "@/features/ai-assistant/ui/GeneratePriceButton.tsx";

type MainFieldsType = {

  category: Categories
  form: UseFormReturn<editFormSchemaType>
}

export const MainFields = ({  category, form }: MainFieldsType) => {
  const errorForm = form.formState.errors
  const placeholder = categoryConfig[category].titlePlaceholder




  return (
    <section className={'flex flex-col gap-[18px]'}>
      <div className={'flex flex-col gap-2 '}>
        <div className={'flex gap-2 items-center'}>
          {errorForm.title && <span className={'text-[14px] text-destructive'}>*</span>}
          <span className={'text-[16px] font-[600]'}>Название</span>
        </div>

        <div className={'flex flex-col relative '}>
          <Input
            placeholder={placeholder}
            className={cn(' w-[456px]', errorForm.title ? 'border-destructive' : '')}
            {...form.register('title')}
          />
          {errorForm.title && (
            <span className={'absolute text-[12px] text-destructive top-[32px]'}>{errorForm.title.message}</span>
          )}
        </div>
      </div>

      <div className={'flex w-full h-[1px] bg-chart-2'} />

      <div className={'flex flex-col gap-2 '}>
        <div className={'flex gap-2 items-center'}>
          {errorForm.price && <span className={'text-[14px] text-destructive'}>*</span>}
          <span className={'text-[16px] font-[600]'}>Цена</span>
        </div>
        <div className={'flex  relative gap-6 '}>


          <Input
            placeholder="Цена"
            inputMode="numeric"
            className={cn(' w-[456px]', errorForm.price ? 'border-destructive' : '')}
            {...form.register('price', {
              onChange: (e) => e.target.value = e.target.value.replace(/\D/g, ''),
            })}
          />
          {errorForm.price && <span className={'absolute text-[12px] text-destructive top-[32px]'}>{errorForm.price.message}</span>}
         <GeneratePriceButton  form={form} />
        </div>
      </div>

      <div className={'flex w-full h-[1px] bg-chart-2'} />
    </section>
  )
}
