import type { Role } from './types.ts'

/** Whole years since the earliest role started. */
export function yearsOfExperience(roles: Role[], asOf = new Date()): number {
  const earliest = roles.map((role) => role.start).sort()[0]
  if (!earliest) return 0
  const [year, month] = earliest.split('-').map(Number)
  const years =
    asOf.getFullYear() - year - (asOf.getMonth() + 1 < month ? 1 : 0)
  return Math.max(years, 0)
}
