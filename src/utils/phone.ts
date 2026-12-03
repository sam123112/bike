import { z } from 'zod'

/**
 * Normalizes Nigerian mobile numbers to E.164 format (+234XXXXXXXXXX).
 * Accepts inputs like "08012345678", "8012345678", or "+2348012345678".
 */
export function normalizeNigerianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '')

  if (digits.startsWith('234') && digits.length === 13) {
    return `+${digits}`
  }

  if (digits.startsWith('0') && digits.length === 11) {
    return `+234${digits.slice(1)}`
  }

  if (digits.length === 10 && /^[789]/.test(digits)) {
    return `+234${digits}`
  }

  return raw.trim()
}

export function isValidNigerianPhone(raw: string): boolean {
  const normalized = normalizeNigerianPhone(raw)
  return /^\+234[789][01]\d{8}$/.test(normalized)
}

export const nigerianPhoneSchema = z
  .string()
  .trim()
  .min(1, 'Phone number is required')
  .refine(isValidNigerianPhone, {
    message: 'Enter a valid Nigerian phone number (e.g. 0803 123 4567)',
  })
  .transform(normalizeNigerianPhone)
