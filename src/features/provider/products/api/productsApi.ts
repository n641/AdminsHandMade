import type { ProductsData } from '../types'

/** INTEGRATION SEAM — My Products. Replace with a Supabase query on `products` for the signed-in provider. */
const MOCK_PRODUCTS: ProductsData = {
  stats: { stockAlertCount: 4, performanceChangePct: 12, newOrders: 8 },
  totalCount: 42,
  products: [
    { id: 'p1', name: 'Speckled Earth Mug', category: 'Ceramics', type: 'simple', price: 450, stock: 24, status: 'active' },
    { id: 'p2', name: 'Woven Area Rug', category: 'Textiles', type: 'variant', price: 3200, stock: 0, status: 'out_of_stock' },
    { id: 'p3', name: 'Botanical Enamel Pin', category: 'Accessories', type: 'simple', price: 180, stock: 85, status: 'draft' },
    { id: 'p4', name: 'Terracotta Vase', category: 'Ceramics', type: 'simple', price: 1200, stock: 12, status: 'active' },
    { id: 'p5', name: 'Hand-Dyed Scarf', category: 'Textiles', type: 'variant', price: 650, stock: 31, status: 'active' },
  ],
}

export async function fetchProducts(): Promise<ProductsData> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return MOCK_PRODUCTS
}
