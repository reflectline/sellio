import {Textarea} from "@/shared/ui/textarea.tsx";
import type {UseFormReturn} from "react-hook-form";
import type {editFormSchemaType} from "@/features/edit/lib/edit.schema.ts";
import {GenerateDescriptionButton} from "@/features/ai-assistant/ui/GenerateDescriptionButton.tsx";


type DescriptionType = {
  form: UseFormReturn<editFormSchemaType>
}

export const Description = ({form}:DescriptionType) => {



  return (
    <div className={'flex flex-col gap-2  '}>


      <span>Описание</span>
      <Textarea
        className={''}

        id="feedback"
        placeholder="Введите описание..."
        rows={4}
        {...form.register('description')}
      />
      <div>
        <GenerateDescriptionButton form={form} />
      </div>


    </div>
  )
}