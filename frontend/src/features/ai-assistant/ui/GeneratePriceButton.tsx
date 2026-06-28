import { Button } from '@/shared/ui/button.tsx'
import { Lightbulb, LoaderCircle, RotateCw } from 'lucide-react'
import type { UseFormReturn } from 'react-hook-form'
import type { editFormSchemaType } from '@/features/edit/lib/edit.schema.ts'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/shared/ui/tooltip.tsx'
import { useGeneratePrice } from '@/features/ai-assistant/api/ai.queries.ts'
import { createPricePrompt } from '@/features/ai-assistant/model/prompts.ts'
import { useState } from 'react'
import { cn } from '@/shared/lib/utils.ts'

type PriceEstimateButtonType = {
  form: UseFormReturn<editFormSchemaType>
}

export const GeneratePriceButton = ({ form }: PriceEstimateButtonType) => {
  const {
    mutate: generatePrice,
    data: aiResponse,
    isIdle,
    isPending,
    isSuccess,
    isError,
    reset
  } = useGeneratePrice()
  const [open, setOpen] = useState<boolean>(false)

  const onClickAiRequestHandler = () => {
    reset()
    generatePrice(createPricePrompt(form.getValues()))
    setOpen(true)
  }
  const applyRecommendationHandler = () => {
    if (!aiResponse) return
    form.setValue('price', aiResponse.recommendedPrice)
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
              <Lightbulb /> Узнать рыночную цену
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
            <div>
              <p>Средняя цена на {aiResponse.title}:</p>
              <ul className={' list-disc pl-5 leading-4 tracking-[0.4px] '}>
                {aiResponse.prices.map((price) => (
                  <li key={price.condition}>
                    <span>
                      {price.min.toLocaleString()} – {price.max.toLocaleString()} ₽
                    </span>{' '}
                    — {price.condition.toLowerCase()}
                  </li>
                ))}
              </ul>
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
