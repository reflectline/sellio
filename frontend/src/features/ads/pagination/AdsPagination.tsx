import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/shared/ui/pagination.tsx'
import {useAdsPagination} from "@/widgets/ads/model/useAdsPagination.ts";

type AdsPaginationType = {
  totalPages: number
}

export const AdsPagination = (props: AdsPaginationType) => {
  const {totalPages} = props
  const {currentPage, setPage}= useAdsPagination()


  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i+1);


  const paginationPreviousHandler= ()=> {
    if (currentPage <= 1) return
    setPage(currentPage - 1)
  }
  const  paginationNextHandler = () => {
    if (currentPage >= totalPages) return
    setPage(currentPage + 1)
  }

  return (
    <Pagination className={'flex justify-start'}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            className={'cursor-pointer'}
            onClick={paginationPreviousHandler} />
        </PaginationItem>

        {pageNumbers.map((p) => {
          return (
            <PaginationItem key={p}>
              <PaginationLink
                className={"cursor-pointer hover:bg-white"}
                isActive={currentPage === p}
                onClick={() => setPage(p)}
              >
                {p}
              </PaginationLink>
            </PaginationItem>
          )
        })}


        <PaginationItem>
          <PaginationNext
            className={'cursor-pointer'}
            onClick={paginationNextHandler}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
