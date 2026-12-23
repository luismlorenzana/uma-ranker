// Published art names an Uma as its author wrote her. Resolve that to her character, or to the sister who wears one outfit.
import type { CharacterArtIdentity } from '@luismlorenzana/uma-data'
import { identityByOutfit, type UmaProfiles, type TierCatalog } from '@uma-ranker/model'

/** Normalize spacing and punctuation when matching a character by name. */
const nameKey = (name: string): string => name.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '')

interface NamedCharacter { id: number; name: { global?: string | null; en?: string | null; ja?: string | null } }

export function characterNames(characters: readonly NamedCharacter[]): Map<string, number> {
  const names = new Map<string, number>()
  for (const c of characters) for (const name of [c.name.global, c.name.en, c.name.ja]) {
    const key = name ? nameKey(name) : ''
    if (key && !names.has(key)) names.set(key, c.id)
  }
  return names
}

/** A sister keeps her real character and her outfit together; a character's own name always wins over a sister's. */
export function artIdentityByName(names: ReadonlyMap<string, number>, catalog: TierCatalog, profiles: UmaProfiles): (name: string) => CharacterArtIdentity | null {
  const identities = new Map<string, CharacterArtIdentity>([...names].map(([name, characterId]) => [name, { characterId }]))
  const wearers = identityByOutfit(catalog, profiles)
  for (const uma of catalog.umas) for (const outfit of uma.outfits) {
    const wearer = wearers.get(outfit.id)
    const key = wearer?.sister ? nameKey(wearer.name) : ''
    if (key && !identities.has(key)) identities.set(key, { characterId: Number(uma.id), outfitId: outfit.id })
  }
  return (name) => identities.get(nameKey(name)) ?? null
}
