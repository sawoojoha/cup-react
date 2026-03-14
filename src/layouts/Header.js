import React, { useState } from 'react';

import List from './List';

import HeaderDetail from './HeaderDetail';
import { useMediaQuery } from 'react-responsive';
const Header = ({isMobile}) => {
const isBig = useMediaQuery({ minWidth: 481, maxWidth: 1230 });

    return (

        <div className='header' spellCheck="false">
      <HeaderDetail />
        {isBig ?  <></>  :  <List /> }
      </div>
    );
};

export default Header;     