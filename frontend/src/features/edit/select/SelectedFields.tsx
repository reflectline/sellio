import type {Categories} from "@/entities/ad/model/types.ts";
import { useController, type UseFormReturn } from 'react-hook-form'
import type {editFormSchemaType} from "@/features/edit/lib/edit.schema.ts";
import {selectFields} from "@/entities/edit/model/constants.ts";
import { Select } from '@/shared/ui/select.tsx'

import { SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select.tsx'

type FieldsType = {
  currentCategory: Categories
  form: UseFormReturn<editFormSchemaType>
  field: string
}

export const SelectFields = ({ currentCategory, form, field }: FieldsType) => {

  const selectOptions = Object.entries(
    selectFields[currentCategory]?.[field as keyof typeof selectFields[typeof currentCategory]]
  )

  const { field: rhfField } = useController({
    name: `params.${field}` as any,
    control: form.control,
  })

  return (
    <Select   value={rhfField.value} onValueChange={rhfField.onChange}>
      <SelectTrigger >
        <SelectValue placeholder="Выберите значение" />
      </SelectTrigger>

      <SelectContent className={'p-1'} position="popper"  align="start" >
        {selectOptions.map(([key, label]) => (
          <SelectItem  key={key} value={key}>
            {label as string}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}