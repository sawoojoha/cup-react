import React, { useState } from 'react';
import { Link,} from 'react-router-dom';
import {  useRecoilState} from 'recoil';
import { userState } from '../recoil/user';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { modalActivceState } from '../recoil/channel';
import { faCameraRetro, faUser } from '@fortawesome/free-solid-svg-icons';
import { backend_url } from '../utils';
const Watchheader = () => {

    const [searchText, setSearchText] = useState('');
    const [user, setUser] = useRecoilState(userState);
    const navigate = useNavigate();
const [active, setActive] = useRecoilState(modalActivceState)



    function logOut(){
        setUser(null); navigate("/") }


        const handleSearch = () => {
            if (searchText) {
              navigate(`/search?s=${encodeURIComponent(searchText)}`); // 쿼리 문자열 형식으로 이동
            }
          };

    return (
            
        <div className='header'>
        <h1 className='openH'>
        <Link to='/' className='HomeLink'>failov</Link>
        <div className='search-container'>
              <input    type="text" className='search-input' placeholder='검색' value={searchText} onChange={(e) => setSearchText(e.target.value)}/>
    <button className='search-button' onClick={handleSearch}>검색</button> {/* 클릭 시 검색 함수 호출 */}
        </div>
       </h1>
        <div className='menu'>
         <span> {user ? ( <Link to='/' className='link ' onClick={logOut} >로그아웃</Link>)    :   (<Link to='/join' className='link'>회원가입</Link>)  }     </span>
         <span>{user ? null : (<Link to={`${backend_url}/oauth2/authorization/google`} className='link'>로그인  <FontAwesomeIcon icon={faUser} style={{marginBottom:"1px"}} /></Link> )} </span>
           <span>{user ? (<Link to={`/studio/channel/${user.userId}`} className='link' onClick={() => setActive(true)}>만들기<FontAwesomeIcon icon={faCameraRetro}/></Link>) : 
          (<Link className='link'>만들기<FontAwesomeIcon icon={faCameraRetro}/></Link>)} </span>
          <span> {user && user.picture ? ( <Link to={`/myProfile/${user.sub}`}>  <img src={user.createdPicture} alt="Profile" /></Link> ) : null}</span>
        </div>
    </div>
 
    );
};

export default Watchheader;