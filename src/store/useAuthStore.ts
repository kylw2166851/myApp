import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthStore {
    token: string | null
    userInfo: any
    permissions: string[]
    btnPermissions: string[]
    role: string

    //登录
    login: (data: {
        token: string
        userInfo: any
        permissions: string[]
        btnPermissions: string[]
        role: string
    }) => void

    //登出
    logout: () => void

    //菜单鉴权
    hasPermission: (perm: string) => boolean

    //按钮级鉴权
    hasBtnPermission: (perm: string) => boolean

}

const useAuthStore = create<AuthStore>()(persist(
    (set, get, api) => ({
        token: null,
        userInfo: null,
        // 菜单级鉴权  比如 ['/','/user']
        permissions: [],
        // 权限标识，比如 ['user:list', 'user:add', 'order:list']
        btnPermissions: [],
        // 角色 admin / user
        role: '',

        // 登录
        login: (data) => {
            // debugger
            set({
                token: data.token,
                userInfo: data.userInfo,
                permissions: data.permissions,
                btnPermissions: data.btnPermissions,
                role: data.role,
            });
        },

        // 登出
        logout: () => {
            set({
                token: null,
                userInfo: null,
                permissions: [],
                btnPermissions: [],
                role: ''
            })
        },

        hasPermission: (perm) => {
            // debugger
            return get().permissions.includes(perm)
        },

        hasBtnPermission: (perm) => {
            return get().btnPermissions.includes(perm)
        }
    }),
    {
        name: 'auth-storage'
    }
))
export default useAuthStore