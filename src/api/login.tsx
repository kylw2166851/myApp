import axios from './config.tsx'
import type { UserInfo } from '@/interface/login'

// 登录
export const loginApi = (params: UserInfo) => {
  // debugger
  return axios.get('/api/login', { params })
}

// 登出
export const logoutApi = () => {
  return axios.get('/api/logout')
}
