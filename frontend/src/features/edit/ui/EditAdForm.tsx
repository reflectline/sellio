import {SelectedCategory} from "@/features/edit/ui/SelectedCategory.tsx";
import { editFormSchema, type editFormSchemaType } from '@/features/edit/lib/edit.schema.ts'
import type { Categories, ItemUpdateIn } from '@/entities/ad/model/types.ts'
import {getCategoryEmptyParams} from "@/entities/edit/model/getCategoryEmptyParams.ts";
import  {type SubmitHandler, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import { useState } from 'react'
import {MainFields} from "@/features/edit/ui/MainFields.tsx";
import {CharacteristicsFields} from "@/features/edit/ui/CharacteristicsField.tsx";
import {ActionButtons} from "@/features/edit/ui/ActionButtons.tsx";
import {Description} from "@/features/edit/ui/Description.tsx";
import {useUpdateAd} from "@/entities/ad/api/ads.queries.ts";
import {notify} from "@/shared/api/lib/notify.ts";


type EditAdFormType = {
  ad: ItemUpdateIn
}

export const EditAdForm = ({ ad }: EditAdFormType) => {
  const [currentCategory, setCurrentCategory] = useState<Categories>(ad.category)

  const form = useForm<editFormSchemaType>({
    resolver: zodResolver(editFormSchema as never),
    defaultValues: {
      title: ad.title ?? '',
      price: ad.price ?? 0,
      description: ad.description ?? '',
      params: ad.params ?? {},
    },
    mode: 'onChange',
  })
  const {mutate: updateAd} = useUpdateAd()

  const changeCategoryHandler = (category: Categories) => {
    setCurrentCategory(category, )
    form.reset({

      title: ad.title,
      price: ad.price,
      description: ad.description ?? '',
      params: getCategoryEmptyParams(category),
    })
  }

  const onSubmit: SubmitHandler<editFormSchemaType> = (data) => {

    const payload = {
      category: currentCategory,
      title: data.title,
      price: data.price,
      description: data.description,
      params: data.params,
    }
    console.log(payload)


    console.log(data.params)
    updateAd({id: ad.id, data: payload}, {
      onSuccess: () => notify.success('Изменения сохранены'),
      onError: () => notify.error('Ошибка сохранения')
    })
    console.log(data)
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className={'flex flex-col  gap-[18px]'}>
      <SelectedCategory currentCategory={currentCategory} onValueChange={changeCategoryHandler} />

      <section className={'flex flex-col w-full gap-[18px]'}>
        <MainFields category={currentCategory} form={form} />
        <CharacteristicsFields form={form} currentCategory={currentCategory} />
        <Description form={form}/>
        <ActionButtons ad={ad} form={form} setCurrentCategory={setCurrentCategory}  />
      </section>
    </form>
  )
}