import axios from "axios";

// 创建axios实例
const instance = axios.create({
    baseURL: '/', // 基础路径
    timeout: 5000, // 超时时间
    headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
    }
})

// 请求拦截器
instance.interceptors.request.use(
    (config) => {
        // 可以在这里添加token等请求头
        // config.headers.Authorization = `Bearer ${localStorage.getItem('token')}`
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

// 响应拦截器
instance.interceptors.response.use(
    (response) => {
        // debugger
        // 统一处理响应数据
        return response.data
    },
    (error) => {
        // 统一处理错误
        console.error('请求失败:', error.message)
        return Promise.reject(error)
    }
)

export default instance