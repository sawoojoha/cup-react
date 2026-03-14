import { faClockRotateLeft, faComments, faCommentsDollar, faHouse } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from "./List.module.css"
const List = () => {

    const location = useLocation();


    return (
        <div className={styles.list}>


<Link to="/"className={`${styles.bigMenu} ${location.pathname === '/' ? `${styles.active}` : ''}`}>
          <FontAwesomeIcon icon={faHouse} className={styles.icon} />홈
        </Link>



        <Link to="/history" className={`${styles.bigMenu} ${location.pathname === '/history' ? `${styles.active}` : ''}`}>
          <FontAwesomeIcon icon={faClockRotateLeft} className={styles.icon} />기록
        </Link>

      
               <Link to="/seeBoard" className={`${styles.bigMenu} ${location.pathname === '/seeBoard' ? `${styles.active}` : ''}`}>
          <FontAwesomeIcon icon={faCommentsDollar} className={styles.icon} />커뮤니티
        </Link>

        
     <Link to="/paypal" className={`${styles.bigMenu} ${location.pathname === '/paypal' ? `${styles.active}` : ''}`}>
          <FontAwesomeIcon icon={faClockRotateLeft} className={styles.icon} />Paypal
        </Link>


        <Link to="/load" className={`${styles.bigMenu} ${location.pathname === '/load' ? `${styles.active}`: ''}`}>
          <FontAwesomeIcon icon={faClockRotateLeft} className={styles.icon} />Load
        </Link>

        <Link to="/ad" className={`${styles.bigMenu} ${location.pathname === '/ad' ? `${styles.active}` : ''}`}>
          <FontAwesomeIcon icon={faClockRotateLeft} className={styles.icon} />ad
        </Link>

       

        <Link to="/purchase" className={`${styles.bigMenu} ${location.pathname === '/purchase' ? `${styles.active}` : ''}`}>
          <FontAwesomeIcon icon={faClockRotateLeft} className={styles.icon}/>물건 구매
        </Link>




        <Link to="/whereyou" className={`${styles.bigMenu} ${location.pathname === '/toStream' ? `${styles.active}`: ''}`}>
          <FontAwesomeIcon icon={faClockRotateLeft} className={styles.icon} />노알라
        </Link>

        <Link to="/optimal" className={`${styles.bigMenu} ${location.pathname === '/toStream' ? `${styles.active}`: ''}`}>
          <FontAwesomeIcon icon={faClockRotateLeft} className={styles.icon} />최적의
        </Link>

        <Link to="/spriteImage" className={`${styles.bigMenu} ${location.pathname === '/toStream' ? `${styles.active}` : ''}`}>
          <FontAwesomeIcon icon={faClockRotateLeft} className={styles.icon} />스프라이트
        </Link>

        
        <Link to="/search" className={`${styles.bigMenu} ${location.pathname === '/toStream' ? `${styles.active}` : ''}`}>
          <FontAwesomeIcon icon={faClockRotateLeft} className={styles.icon} />검색
        </Link>

      

        {/* 나머지 링크들... */}
      </div>
    );
};

export default List;