/** My Products (P-2) data contract. Shaped after `products` scoped to the provider. */

export type ProductType = 'simple' | 'variant'
export type ProductStatus = 'active' | 'out_of_stock' | 'draft'

export interface ProductRow {
  id: string
  name: string
  category: string
  type: ProductType
  price: number
  stock: number
  status: ProductStatus
  imageUrl?: string | null
}

export interface ProductsStats {
  stockAlertCount: number
  performanceChangePct: number
  newOrders: number
}

export interface ProductsData {
  stats: ProductsStats
  products: ProductRow[]
  totalCount: number
}
