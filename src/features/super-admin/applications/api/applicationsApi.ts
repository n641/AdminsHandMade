import type { ApplicationsData } from '../types'

/**
 * INTEGRATION SEAM — Partner Applications. Replace with a Supabase query on the
 * applications queue. Approve/Reject call `approve_application` / `reject_application`.
 */
const MOCK_APPLICATIONS: ApplicationsData = {
  stats: { awaitingReview: 12, activePartners: 148, growthMoMPct: 24, avgResponseDays: 1.4 },
  counts: { pending: 12, approved: 0, rejected: 0 },
  pending: [
    {
      id: 'app-1',
      applicantName: 'Sarah J. Woods',
      email: 'sarah.woods@handmade.com',
      storeName: 'Earthen Echoes Studio',
      category: 'Ceramics',
      about: "I've been working with clay for over 15 years, inspired by Nilotic patterns.",
      portfolioCount: 4,
    },
    {
      id: 'app-2',
      applicantName: 'Omar Al-Fayed',
      email: 'omar.art@craft.com',
      storeName: 'Woven Heritage',
      category: 'Textiles',
      about: 'Our family has been weaving kilims for three generations in Fowa.',
      portfolioCount: 8,
    },
    {
      id: 'app-3',
      applicantName: 'Nora Hassan',
      email: 'nora.h@jewelrydesign.com',
      storeName: 'Desert Bloom Adornments',
      category: 'Jewelry',
      about: 'Hand-forged silver jewelry using recycled materials.',
      portfolioCount: 12,
    },
  ],
}

export async function fetchApplications(): Promise<ApplicationsData> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return MOCK_APPLICATIONS
}
