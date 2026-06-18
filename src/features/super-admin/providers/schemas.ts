import { z } from 'zod'

/** Messages are i18n keys (namespace `superAdmin`), resolved at render time. */
export const createProviderSchema = z.object({
  ownerName: z.string().trim().min(2, 'createProvider.validation.ownerName'),
  email: z.string().trim().min(1, 'createProvider.validation.emailRequired').pipe(z.email('createProvider.validation.emailInvalid')),
  storeName: z.string().trim().min(2, 'createProvider.validation.storeName'),
  category: z.string().min(1, 'createProvider.validation.category'),
  whatsapp: z.string().trim().min(6, 'createProvider.validation.whatsapp'),
  bankDetails: z.string().trim().min(4, 'createProvider.validation.bankDetails'),
})

export type CreateProviderValues = z.infer<typeof createProviderSchema>
