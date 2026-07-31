import { Permission } from "./permissions.js";
import { Role } from "./roles.js";
const adminPermissions = new Set<Permission>([
  Permission.MANAGE_ALL_PRODUCTS,
  Permission.MANAGE_ALL_ORDERS,
  Permission.MANAGE_CATEGORIES,
  Permission.MANAGE_USERS,
  Permission.MANAGE_REVIEWS,
  Permission.MANAGE_VENDORS,
]);

export const RolePermissions: Readonly<Record<Role, ReadonlySet<Permission>>> =
  {
    [Role.USER]: new Set(),

    [Role.VENDOR]: new Set([
      Permission.MANAGE_OWN_PRODUCTS,
      Permission.MANAGE_OWN_ORDERS,
    ]),

    [Role.ADMIN]: adminPermissions,

    [Role.SUPER_ADMIN]: new Set([
      ...adminPermissions,
      Permission.MANAGE_ADMINS,
    ]),
  };
