import React, { useState } from 'react'
import './login.less';
import { Button, Input, message } from 'antd';
import { loginApi } from '../../api/login';
import type { UserInfo } from '@/interface/login';
import { useNavigate } from 'react-router';
import useAuthStore from '../../store/useAuthStore';

export default function login() {
    const navigate = useNavigate();
    const login = useAuthStore(state => state.login)
    const [userInfo, setUserInfo] = useState<UserInfo>({
        act: 'admin',
        pwd: '123456'
    });

    const handleChange = (
        value: string,
        info: keyof UserInfo
    ) => {
        userInfo[info] = value;
        setUserInfo({ ...userInfo });
    }
    //登录
    const loginFunc = async () => {
        const res: any = await loginApi(userInfo);
        if (res.success) {
            // debugger
            message.success('登录成功')
            // 2. 存到 Zustand
            login(res.data);
            sessionStorage.setItem('token', res.data.token);
            sessionStorage.setItem('role', res.data.role);
            navigate('/');
            // src/store/user.ts

        }
    }
    return (
        <div className='login'>
            <div className='login-card'>
                <div className='login-card-item'>
                    <span>账号</span>
                    <Input value={userInfo.act} onChange={(e) => handleChange(e.target.value, 'act')} />
                </div>
                <div className='login-card-item'>
                    <span>密码</span>
                    <Input value={userInfo.pwd} onChange={(e) => handleChange(e.target.value, 'pwd')} />
                </div>
                <Button className='login-card-btn' type='primary' onClick={loginFunc}>登录</Button>
            </div>
        </div>
    )
}
