import { useMemo } from 'react';
import { Layout, Menu, Button } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router';
import useAuthStore from '../../store/useAuthStore';
import './nav.less';

const { Header, Sider, Content } = Layout;

// 模拟菜单配置，后面可以根据权限过滤
const menuItems = [
    {
        key: '/',
        label: '首页',
    },
    {
        key: '/user',
        label: '用户管理',
    },
    // {
    //     key: '/permission',
    //     label: '权限管理',
    // },
    {
        key: '/profile',
        label: '个人中心',
    },
];




export default function BasicLayout() {
    const navigate = useNavigate();
    const location = useLocation();
    const permissions = useAuthStore(state => state.permissions);

    // 过滤有权限的菜单
    const filterMenuItems = useMemo(() => {
        return menuItems.filter(item => useAuthStore.getState().hasPermission(item.key))
    }, [permissions]);

    return (
        <Layout style={{ height: 'calc(100% - 70px)' }}>
            <Sider theme="light" width='100%' className='nav-sider-cls'>
                <Menu
                    className='nav-cont'
                    theme="light"
                    mode="inline"
                    selectedKeys={[location.pathname]}
                    onClick={({ key }) => navigate(key)}
                    items={filterMenuItems}
                />
            </Sider>
        </Layout>
    );
}