import { optionalString } from '#lib/seo.ts'
import type { Profile } from '#lib/types.ts'

export function readProfileUsername(value: unknown): string {
  const login = optionalString(value, 'profile')
  if (login && !/^[a-z0-9](?:[a-z0-9]|-(?=[a-z0-9])){0,38}$/iu.test(login)) {
    throw new Error('Expected "profile" is GitHub username, not URL.')
  }
  return login
}

export function resolveProfile(login: string, fallback: Profile, name: string): Profile {
  if (!login) return fallback
  const profileUrl = `https://github.com/${login}`
  return { login, name, profileUrl, avatarUrl: `${profileUrl}.png` }
}
