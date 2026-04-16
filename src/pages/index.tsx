import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.less';
import Nav from './component/nav';
import Login from './page/login';
import headerPng from './public/image/header-man.png';
import { createBrowserRouter, RouterProvider, Outlet, Navigate, useLocation, useNavigate } from "react-router";
import router from './component/router';
import { logoutApi } from '@/api/login';
import moment from 'moment';
import 'dayjs/locale/zh-cn'; // 当时不加日期内部的年月没有汉化
import 'antd/dist/reset.css';
import { ConfigProvider } from 'antd';
import locale from 'antd/es/locale/zh_CN';
import useAuthStore from '../store/useAuthStore';


function RootLayout() {
  const navigate = useNavigate();
  const logout = useAuthStore().logout
  const location = useLocation();
  let headName = '';

  for (let i = 0; i < router.length; i++) {
    if (router[i].path === location.pathname) {
      headName = router[i].name;
      break;
    }
  }
  const handleLogout = async () => {
    const res: any = await logoutApi();
    if (res.success) {
      logout();
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('role');
      navigate('/login');
    }
  }

  return (

    <div className='cont'>
      <div className='cont-nav'>
        <div className='cont-nav-title' onClick={handleLogout}>
          <img src={headerPng} alt="" />
          <span>后台管理系统</span>
        </div>
        <Nav />
      </div>
      <div className='cont-right'>
        <div className='cont-right-header'>{headName}</div>
        <Outlet />
      </div>
    </div>
  )
}

// 权限校验高阶组件
const RequireAuth = ({ children }: { children: React.ReactNode }) => {
   const token = useAuthStore(state => state.token);
  return token ? <>{children}</> : <Navigate to="/login" replace />;
};


// 重新配置路由，把根布局作为父路由
const rootRouter = createBrowserRouter([
  {
    path: '/',
    element: <RequireAuth><RootLayout /></RequireAuth>, // 根布局包裹所有页面
    children: router,
  },
  {
    path: '/login',
    element: <Login />,
  }
]);

// 渲染根组件
const root = ReactDOM.createRoot(document.getElementById('root')!);
{/* 外层只需要一个RouterProvider */ }
//React.StrictMode 在开发模式下会发现很多问题
root.render(
  <ConfigProvider
    locale={locale}
    theme={{
      token: {
        colorPrimary: '#1890ff',
      },
    }}
  >
    <RouterProvider router={rootRouter} />
  </ConfigProvider>
);

export default RootLayout;