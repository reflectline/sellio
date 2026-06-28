export const sortOptions = [
  {
    value: 'createdDesc',
    label: 'По новизне (сначала новые)',
    sortColumn: 'createdAt',
    sortDirection: 'desc',
  },
  {
    value: 'createdAsc',
    label: 'По новизне (сначала старые)',
    sortColumn: 'createdAt',
    sortDirection: 'asc',
  },
  {
    value: 'titleAsc',
    label: 'По названию (А → Я)',
    sortColumn: 'title',
    sortDirection: 'asc',
  },
  {
    value: 'titleDesc',
    label: 'По названию (Я → А)',
    sortColumn: 'title',
    sortDirection: 'desc',
  },
] as const