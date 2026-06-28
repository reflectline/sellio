import {Button} from "@/shared/ui/button.tsx";
import type { Categories, ItemUpdateIn } from '@/entities/ad/model/types.ts'
import type {UseFormReturn} from "react-hook-form";
import type {editFormSchemaType} from "@/features/edit/lib/edit.schema.ts";


type ActionButtonsType = {
  ad:ItemUpdateIn
  setCurrentCategory: (category: Categories) => void
  form: UseFormReturn<editFormSchemaType>
}

export const ActionButtons = ({ ad, setCurrentCategory, form }: ActionButtonsType) => {
  const hasErrors  = Object.entries(form.formState.errors).length > 0

  const cancelHandler = () => {
    setCurrentCategory(ad.category)
    form.reset({
      title: ad?.title ?? '',
      price: ad?.price ?? 0,
      description: ad?.description ?? '',
      params: ad?.params ?? {},
    })
  }

  return (
    <div className={'flex  gap-2 pb-[40px]'}>
      <Button
        disabled={hasErrors }
        type="submit"
        className={'w-[108px] bg-blue py-[19px] mt-[2px] px-[16px] text-[16px] hover:bg-blue-acc'}
      >
        Сохранить
      </Button>
      <Button
        type="button"
        className={'w-[108px] bg-muted-foreground py-[19px] mt-[2px] px-[16px] text-[16px] '}
        onClick={cancelHandler}
      >
        Отменить
      </Button>
    </div>
  )
}