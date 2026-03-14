import React, { useState,useEffect, useRef, } from 'react';
import { Link, useNavigate } from 'react-router-dom'
import {  useRecoilState} from 'recoil';
import { userState } from '../recoil/user';
import { isDropMenuOpenState, modalActivceState } from '../recoil/channel';
import List from './List';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCameraRetro, faCoins, faUser } from '@fortawesome/free-solid-svg-icons';
import { backend_url } from '../utils';
import Search from './Search';
function HeaderDetail() {

      const containerRef = useRef(null);
        const [user, setUser] = useRecoilState(userState);
        console.log(user?.userId)
    const [active, setActive] = useRecoilState(modalActivceState)
    const [isDropMenuOpen, setDropMenuOpen] = useRecoilState(isDropMenuOpenState);
console.log(user)

const logout = async () => {
  const token = localStorage.getItem("accessToken");

  try {
    await fetch(`${backend_url}/api/v1/auth/logout`, {
      method: "POST",
      credentials: "include", // ✅ JSESSIONID 포함해서 서버 세션도 끊기
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
  } catch (e) {
    console.error(e);
  } finally {
    localStorage.removeItem("accessToken");
    setUser(null);
  }
};








useEffect(() => {
  function handleClickOutside(event) {
    if (containerRef.current && !containerRef.current.contains(event.target)) {
      setDropMenuOpen(false);  // 외부 클릭 시 드롭다운 메뉴 닫기
    }
  }

  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);



  return (
   <>
 
          <h1 className='openH' >
          <Link to='/' className='HomeLink'>Header</Link>
        <Search />
        </h1>
        <div className='menu'>

     <span style={{position:"relative",top:"5px",right:"360px",width:"100px" ,display:"flex",alignItems:"center"}}>
            {user ? (<Link className='createLink' onClick={() => (setActive(true),setDropMenuOpen(false))}><FontAwesomeIcon icon={faCoins}/>{user.coin}</Link>) : 
        <></>} </span>



     <span style={{position:"relative",top:"5px",right:"280px",width:"100px" ,display:"flex",alignItems:"center"}}>
            {user ? (<Link to={`/studio/channel/${user.userId}`} className='createLink' onClick={() => (setActive(true),setDropMenuOpen(false))}>만들기<FontAwesomeIcon icon={faCameraRetro}/></Link>) : 
        <></>} </span>



    <span style={{position:"relative",top:"5px",right:"100px",width:"100px" ,display:"flex",alignItems:"center"}}>
         {user ? <></> : (<Link to={`${backend_url}/oauth2/authorization/google`}  style={{position: "relative",  width: "100px",  }}>로그인  <FontAwesomeIcon icon={faUser} style={{marginBottom:"1px"}} /></Link> )} 
       </span>
       
       
       



          <span style={{position:"relative",right:"130px",width:"0"}}>
            
            {user && 
              <div className="dropdown" style={{width:"0"}} ref={containerRef}>
                  <div className="dropdown-toggle">
            <img style={{ position: "relative", right: "-70px", top: "14px" }}src={user.createdPicture || user.picture} alt="Profile" className="profile-img"onClick={() => setDropMenuOpen(!isDropMenuOpen)}/>
            </div>

       {isDropMenuOpen && (
          <ul className="dropdown-content">
        <Link  className="dropdown-content-content"    to={`/studio/channel/${user.userId}`}    style={{ borderRadius: "5px 5px 0 0" }}  onClick={() => setDropMenuOpen(false)}>   보관함  </Link>
        <Link   onClick={logout}  className="dropdown-content-content" style={{ borderTop: "0", borderRadius: "0 0 5px 5px", position:"relative",top:"-20px"}} >로그아웃</Link>
      </ul>
    )}
  </div>
}</span>




            </div>
   </>
  
  )
}

export default HeaderDetail