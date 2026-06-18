import type { BannersData } from '../types'

/** INTEGRATION SEAM — Banners. Replace with Supabase CRUD on `banners` (order, active, link). */
const MOCK_BANNERS: BannersData = {
  totalCount: 12,
  rotationIntervalSeconds: 5,
  banners: [
    { id: 'b1', title: 'Winter Pottery Sale', subtitle: 'High-conversion hero', destination: '/category/ceramics', order: 1, active: true },
    { id: 'b2', title: 'New Artisan Spotlight', subtitle: 'Featured collection', destination: '/artisans/weaver-collective', order: 2, active: true },
    { id: 'b3', title: 'Autumn Leatherware', subtitle: 'Scheduled: Sept 1st', destination: '/collection/leather', order: 3, active: false },
  ],
}

export async function fetchBanners(): Promise<BannersData> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return MOCK_BANNERS
}
