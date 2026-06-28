export type ItemsGetOut = {
  items: Item[];
  total: number;
}
export type Item = {
  id: number
  category: "auto" | "real_estate" | "electronics";
  title: string;
  price: number;
  needsRevision: boolean;
}

export type GetAdsParams = {
  q?: string,
  limit?: number
  skip?:number
  sortColumn?: SortColumn
  sortDirection?: SortDirection
  needsRevision?: boolean
  categories?: Categories[]
}
export type Categories = 'auto' | 'real_estate' | 'electronics'
export type SortColumn = 'title' | 'createdAt'
export type SortDirection = 'asc' | 'desc'
export type View = 'grid' | 'list' | null


export type ItemUpdateIn = {
  id: number
  category: 'auto' | 'real_estate' | 'electronics';
  title: string;
  description?: string;
  price: number;
  createdAt: string
  updatedAt: string
  params: AutoItemParams | RealEstateItemParams | ElectronicsItemParams;
};
export type ItemUpdateOut = {
  category: 'auto' | 'real_estate' | 'electronics';
  title: string;
  description?: string;
  price: number;
  params?: AutoItemParams | RealEstateItemParams | ElectronicsItemParams;
};


type AutoItemParams = {
  brand?: string;
  model?: string;
  yearOfManufacture?: number;
  transmission?: 'automatic' | 'manual'
  mileage?: number;
  enginePower?: number;
};
type RealEstateItemParams = {
  type?: 'flat' | 'house' | 'room'
  address?: string;
  area?: number;
  floor?: number;
};
type ElectronicsItemParams = {
  type?: 'phone' | 'laptop' | 'misc'
  brand?: string;
  model?: string;
  condition?: 'new' | 'used'
  color?: string;
};

