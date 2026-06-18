/** Banners (SA-6) data contract. Shaped after the `banners` table. */

export interface BannerRow {
  id: string
  title: string
  subtitle: string
  destination: string
  order: number
  active: boolean
  imageUrl?: string | null
}

export interface BannersData {
  banners: BannerRow[]
  totalCount: number
  rotationIntervalSeconds: number
}
