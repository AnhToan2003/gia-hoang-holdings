import { Role } from "./auth.types";

export const PERMISSIONS = {
  land: {
    read:   [Role.ADMIN, Role.AGENT, Role.USER],
    create: [Role.ADMIN, Role.AGENT],
    update: [Role.ADMIN, Role.AGENT],
    delete: [Role.ADMIN],
  },
  service: {
    read:   [Role.ADMIN, Role.AGENT, Role.USER],
    create: [Role.ADMIN, Role.AGENT],
    update: [Role.ADMIN, Role.AGENT],
    delete: [Role.ADMIN],
  },
  construction: {
    read:   [Role.ADMIN, Role.AGENT, Role.USER],
    create: [Role.ADMIN, Role.AGENT],
    update: [Role.ADMIN, Role.AGENT],
    delete: [Role.ADMIN],
  },
  admin: {
    access:       [Role.ADMIN],
    manage_users: [Role.ADMIN],
  },
} as const;

type Resource = keyof typeof PERMISSIONS;
type Action<R extends Resource> = keyof (typeof PERMISSIONS)[R];

export function hasPermission<R extends Resource>(
  role: Role,
  resource: R,
  action: Action<R>
): boolean {
  const allowed = PERMISSIONS[resource][action] as readonly Role[];
  return allowed.includes(role);
}
