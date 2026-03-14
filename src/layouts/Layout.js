import React from 'react';
import Header from './Header';
const Layout = ({children,isMobile}) => {

    console.log(isMobile)
    return (
        <>
       {isMobile ? <div>와</div> : <Header isMobile={isMobile} ></Header>}
        {children}
        </>
    );
};

export default Layout;