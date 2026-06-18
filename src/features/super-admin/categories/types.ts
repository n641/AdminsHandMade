/** Categories Management (SA-6) data contract. Shaped after the `categories` table. */

export type CategoryStatus = 'active' | 'draft'

export interface CategoryRow {
  id: string
  nameEn: string
  nameAr: string
  productCount: number
  status: CategoryStatus
  sortOrder: number
  imageUrl?: string | null
}

export interface CategoriesStats {
  totalCategories: number
  totalProducts: number
  activeDisplays: number
}

export interface CategoriesData {
  stats: CategoriesStats
  categories: CategoryRow[]
  totalCount: number
}
