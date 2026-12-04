// verbatimModuleSyntax: type-only imports use `import type`
import type { User } from './types.js'

const users: User[] = [
  { name: 'a', roles: ['admin'] },
  { name: 'b', roles: [] },
]

// module esnext: top-level await
export const loaded = await Promise.resolve(users)

// lib es2025: Object.groupBy, Set methods, iterator helpers, Promise.try
export const byRole = Object.groupBy(users, (user) => user.roles[0] ?? 'none')
export const roles = new Set(['admin']).union(new Set(['user']))
export const names = users.values().map((user) => user.name).toArray()
export const later = await Promise.try(() => users.at(-1)?.name)
