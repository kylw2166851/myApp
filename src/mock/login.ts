
import { Random } from 'mockjs';

// 登录/登出
export default [
    //登录
    {
        url: '/api/login', // 接口路径
        method: 'get', // 请求方法
        response: (req: any) => { // 响应函数
            const { act, pwd } = req.query;
            if (act !== '' && pwd === '123456') {
                const token = Random.guid();
                return {
                    code: 0, // 状态码
                    success: true,
                    msg: '登录成功', // 消息
                    data: act === 'admin' ?
                        //管理员
                        {
                            token: 'mock-token-xxx',
                            userInfo: {
                                id: 1,
                                username: '管理员',
                                nickname: '管理员'
                            },
                            permissions: ['/', '/user', '/profile'],
                            btnPermissions: ['user:add', 'user:edit', 'user:delete', 'user:batchDelete'],
                            role: 'admin'
                        }
                        :
                        //游客
                        {
                            token: 'mock-token-xxx',
                            userInfo: {
                                id: 1,
                                username: '游客',
                                nickname: '游客'
                            },
                            permissions: ['/', '/user'],
                            btnPermissions: [],
                            role: 'user'
                        }// 数据
                }
            } else {
                return {
                    code: 0, // 状态码
                    success: false,
                    msg: '登录失败', // 消息
                    data: null // 数据
                }
            }

        }
    },
    //登出
    {
        url: '/api/logout', // 接口路径
        method: 'get', // 请求方法
        response: () => { // 响应函数
            return {
                code: 0, // 状态码
                success: true,
                msg: 'success', // 消息
                data: null // 数据
            }
        }
    }
]
