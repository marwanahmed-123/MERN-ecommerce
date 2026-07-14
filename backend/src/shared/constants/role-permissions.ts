import { Permission } from "./permissions.js";
import { Role } from "./roles.js";
const adminPermissions = [
  Permission.MANAGE_ALL_PRODUCTS,
  Permission.MANAGE_ALL_ORDERS,
  Permission.MANAGE_CATEGORIES,
  Permission.MANAGE_USERS,
  Permission.MANAGE_REVIEWS,
  Permission.CREATE_VENDOR,
];
export const RolePermissions: Record<Role, Permission[]> = {
  [Role.USER]: [],

  [Role.VENDOR]: [Permission.MANAGE_OWN_PRODUCTS, Permission.MANAGE_OWN_ORDERS],

  [Role.ADMIN]: adminPermissions,
  [Role.SUPER_ADMIN]: [...adminPermissions, Permission.CREATE_ADMIN],
};
