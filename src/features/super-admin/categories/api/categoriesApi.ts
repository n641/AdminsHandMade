import type { CategoriesData } from '../types'

/** INTEGRATION SEAM — Categories. Replace with Supabase CRUD on `categories`. */
const MOCK_CATEGORIES: CategoriesData = {
  stats: { totalCategories: 24, totalProducts: 1482, activeDisplays: 18 },
  totalCount: 24,
  categories: [
    { id: 'c1', nameEn: 'Ceramics', nameAr: 'الخزف والفخار', productCount: 142, status: 'active', sortOrder: 1 },
    { id: 'c2', nameEn: 'Textiles', nameAr: 'المنسوجات', productCount: 89, status: 'active', sortOrder: 2 },
    { id: 'c3', nameEn: 'Jewelry', nameAr: 'مجوهرات', productCount: 215, status: 'active', sortOrder: 3 },
    { id: 'c4', nameEn: 'Home Decor', nameAr: 'ديكور منزلي', productCount: 312, status: 'draft', sortOrder: 4 },
  ],
}

export async function fetchCategories(): Promise<CategoriesData> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return MOCK_CATEGORIES
}
