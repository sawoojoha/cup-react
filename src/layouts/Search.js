import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { userState } from '../recoil/user';
import { useRecoilState } from 'recoil';
import SearchAutocomplete from './SearchAutocomplete';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

function Search() {
const [user] = useRecoilState(userState);
         const [searchText, setSearchText] = useState('');
         
        const navigate = useNavigate();

    const handleSearch = () => {
        if (searchText) {
          navigate(`/search/tag/${encodeURIComponent(searchText)}`); // 쿼리 문자열 형식으로 이동
        }
      };



  return (
    <div className={`search-container`}>
    <input    type="text" className='search-input' placeholder='검색' value={searchText} onChange={(e) => setSearchText(e.target.value)}  />
    <SearchAutocomplete searchText={searchText} setSearchText={setSearchText} />
<button className='search-button' onClick={handleSearch} ><FontAwesomeIcon icon={faMagnifyingGlass}/></button> 

</div>
  )
}

export default Search