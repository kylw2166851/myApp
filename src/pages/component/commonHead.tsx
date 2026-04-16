import React from 'react';
import { useLocation } from 'react-router';

const CommonHead = ({ children }: { children: React.ReactNode }) => {
    const localtion = useLocation();
    console.log(localtion);
    return (
        <>{children}</>
    )
}
export default CommonHead