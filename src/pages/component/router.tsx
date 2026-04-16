import { lazy, Suspense } from 'react';

const About = lazy(() => import('../page/about'));
const Skill = lazy(() => import('../page/skill'));
const Work = lazy(() => import('../page/work'));
const Contact = lazy(() => import('../page/contact'));

// 2. 通用加载组件
const Loading = () => <div style={{ textAlign: 'center', padding: '20px' }}>Loading...</div>;

const router = [ // 子路由对应Nav的各个链接
    { name: '首页', path: '/', element: <Suspense fallback={<Loading />}><About /></Suspense> },
    { name: '用户管理', path: '/user', element: <Suspense fallback={<Loading />}><Skill /></Suspense> },
    { name: '权限管理', path: '/permission', element: <Suspense fallback={<Loading />}><Work /></Suspense> },
    { name: '个人中心', path: '/profile', element: <Suspense fallback={<Loading />}><Contact /></Suspense> },
    { name: '页面不存在', path: '*', element: <div>404 页面不存在</div> },
]

export default router;