

type AdsHeaderType = {
  total: number
  totalAds: number,
};
export const AdsHeader = ({total, totalAds}: AdsHeaderType) => {
  return (
    <div className="flex flex-col">
      <h1 className="text-[22px] text-foreground font-medium leading-7 ">Мои объявления</h1>
      <p className="text-[18px] text-chart-1 font-medium ">
        {totalAds > 0 ? `${total} объявления` : '0 объявлений'}
      </p>
    </div>
  )
}