import { Spinner } from '@/shared/ui/spinner.tsx'

export const Loader = () => {
  return (
    <div className={' w-full h-screen flex justify-center items-center py-[275px]'}><Spinner /></div>
  )
}
