import type {UseFormReturn} from "react-hook-form";
import type {editFormSchemaType} from "@/features/edit/lib/edit.schema.ts";
import { Button } from '@/shared/ui/button.tsx'
import { Lightbulb, LoaderCircle, RotateCw } from 'lucide-react'
import {useGenerateDescription} from "@/features/ai-assistant/api/ai.queries.ts";
import {useState} from "react";
import {Tooltip, TooltipContent, TooltipTrigger} from "@/shared/ui/tooltip.tsx";
import {cn} from "@/shared/lib/utils.ts";
import {createDescriptionPrompt} from "@/features/ai-assistant/model/prompts.ts";

type GenerateDescriptionButtonType  = {
  form: UseFormReturn<editFormSchemaType>
}


export const GenerateDescriptionButton = ({ form }: GenerateDescriptionButtonType ) => {
  const {
    mutate: generateDescription,
    data: aiResponse,
    isIdle,
    isPending,
    isSuccess,
    isError,
    reset
  } = useGenerateDescription()
  const [open, setOpen] = useState(false);




  const onClickAiRequestHandler = () => {
    reset()
    setOpen(true)
    generateDescription(createDescriptionPrompt(form.getValues()) )
  }
  const applyRecommendationHandler = () => {
    if (!aiResponse) return
    form.setValue('description', aiResponse.recommendedDescription)
    setOpen(false)
    reset()
  }
  const cancelRecommendationHandler = () => {
    reset()
    setOpen(false)
  }


  return (

    <Tooltip open={open}>
      <TooltipTrigger asChild>
        <Button
          type={'button'}
          className={'bg-chart-3 text-chart-4 text-[14px] font-normal hover:bg-chart-3'}
          onClick={onClickAiRequestHandler}
        >
          {isIdle && (
            <span className="flex items-center gap-2">
              <Lightbulb /> Придумать описание
            </span>
          )}
          {isPending && (
            <span className="flex items-center gap-2">
              <LoaderCircle className={cn('size-4', isPending && 'animate-spin')} />
              Выполняется запрос
            </span>
          )}
          {(isSuccess || isError) && (
            <span className="flex items-center gap-2">
              <RotateCw className="size-4" />
              Повторить запрос
            </span>
          )}
        </Button>
      </TooltipTrigger>

      {isError && (
        <TooltipContent className={'bg-error-bg [&>svg]:fill-error-bg  [&>**]:fill-error-bg'}>
          <div className="flex flex-col gap-2 text-[12px]">
            <h4 className={'text-destructive font-medium'}>Произошла ошибка при запросе к AI</h4>
            <div>
              <span>Попробуйте повторить запрос или закройте уведомление</span>
            </div>

            <div>
              <Button
                variant={'outline'}
                className={'bg-error-btn  hover:bg-error-btn text-[12px] h-7 text-foreground '}
                onClick={cancelRecommendationHandler}
              >
                Закрыть
              </Button>
            </div>
          </div>
        </TooltipContent>
      )}

      {aiResponse && (
        <TooltipContent>
          <div className="flex flex-col gap-2 text-[12px]">
            <h4 className="font-medium">Ответ AI: </h4>
            <div className="whitespace-pre-wrap leading-4 tracking-[0.4px]">
              {aiResponse.recommendedDescription}
            </div>

            <div className={'flex gap-[8px] mb-1'}>
              <Button
                className={'bg-blue text-[12px] hover:bg-blue-acc px-2 py-0 h-7'}
                onClick={applyRecommendationHandler}
              >
                Применить
              </Button>
              <Button
                variant={'outline'}
                className={'bg-white hover:bg-ring text-[12px] h-7 text-foreground '}
                onClick={cancelRecommendationHandler}
              >
                Отменить
              </Button>
            </div>
          </div>
        </TooltipContent>
      )}
    </Tooltip>
  )
}