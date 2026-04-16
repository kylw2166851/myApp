// src/config/permission.ts
// 1. 用 type 定义角色类型，替代 enum
export type Role = 'admin' | 'user';

// 2. 角色能访问的菜单key
export const roleMenus: Record<Role, string[]> = {
    admin: ['/', '/user', '/permission', '/profile'],
    user: ['/', '/user', '/profile'],
};

// 3. 角色能使用的按钮权限
export const roleButtons: Record<Role, string[]> = {
    admin: ['user:add', 'user:edit', 'user:delete', 'user:batchDelete'],
    user: [],
};