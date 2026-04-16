import { Button } from 'antd';
import useAuthStore from '@/store/useAuthStore';

interface AuthButtonType {
    perm: string;
    children: React.ReactNode;
    [key: string]: any
}

const AuthButton = (({ perm, children, ...props }: AuthButtonType) => {
    // debugger
    const hasBtnPermission = useAuthStore(state => state.hasBtnPermission(perm));
    if (!hasBtnPermission) return null;
    return <>{children}</>
})

export default AuthButton


// <AuthButton perm="user:add" type="primary" onClick={() => openModal()}>
//   新增用户
// </AuthButton>