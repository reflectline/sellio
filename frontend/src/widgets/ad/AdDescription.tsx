

type AdDescriptionType = {
  description: string | undefined,
}


export const AdDescription = ({description}: AdDescriptionType) => {
  const isDescription = Boolean(description?.trim())

  return (
    <>
      <span className="text-[22px] font-medium">Описание</span>

      {isDescription
        ? <span>{description}</span>
        : <div className="flex items-center justify-center w-full">
          <span>Описание отсутствует</span>
        </div>
      }
    </>
  )
}