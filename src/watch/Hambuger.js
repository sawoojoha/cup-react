

import React, { useState } from 'react';
import { backend_url } from '../utils';

function Hamburger({ video }) {
  const [message, setMessage] = useState('');
  const [keyword, setKeyword] = useState(''); // 검색어 상태 추가
  const [searchResults, setSearchResults] = useState([]); // 검색 결과 상태 추가
  const [loading, setLoading] = useState(false); // 로딩 상태 추가
console.log(video)
  // Video 객체를 서버로 전송하는 fetch 함수
  const saveVideo = async () => {
    try {
      // 서버에 비디오 객체를 POST 요청으로 전송
      const response = await fetch(`${backend_url}/api/v1/setting/save`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(video), // video props를 그대로 전송
      });

      if (response.ok) {
        const data = await response.text();
        setMessage(data); // 성공 메시지 설정
      } else {
        setMessage('데이터 저장에 실패했습니다.');
      }
    } catch (error) {
      setMessage('오류가 발생했습니다.');
      console.error('Error:', error);
    }
  };

  // 검색어 상태 변경 함수
  const handleSearchChange = (e) => {
    setKeyword(e.target.value);
  };

  const handleSearch = async () => {
    if (!keyword) {
      setSearchResults([]); // 검색어가 없으면 결과를 빈 배열로 설정
      return;
    }
  
    setLoading(true); // 검색 시작 시 로딩 상태로 변경
  
    try {
      // GET 요청으로 video와 keyword를 보내기
      const response = await fetch(`http://localhost:8123/api/v1/setting/search?title=${encodeURIComponent(keyword)}`, {
        method: 'GET', // GET 방식으로 요청
        headers: {
          'Content-Type': 'application/json',
        },
      });
  
      if (response.ok) {
        const data = await response.json();
        setSearchResults(data); // 검색 결과 설정
        console.log(data);
      } else {
        setSearchResults([]);
        setMessage('검색에 실패했습니다.');
      }
    } catch (error) {
      setMessage('오류가 발생했습니다.');
      console.error('Error:', error);
    } finally {
      setLoading(false); // 로딩 상태 해제
    }
  };
  
  return (
    <div>
      {/* 비디오 저장 버튼 */}
      <button onClick={saveVideo}>저장</button>
      {/* 저장 후 메시지 표시 */}
      <p>{message}</p>

      {/* 검색 입력 */}
      <input
        type="text"
        value={keyword}
        onChange={handleSearchChange}
        placeholder="검색어 입력"
      />
      <button onClick={handleSearch} disabled={loading}>
        {loading ? '검색 중...' : '검색'}
      </button>

      {/* 검색 결과 표시 */}
      {searchResults.length > 0 && (
        <div>
          <h2>검색 결과</h2>
          <ul>
            {searchResults.map((result, index) => (
              <li key={index}>{result.nickname}</li>
            ))}
          </ul>
        </div>
      )}

      {/* 에러 메시지 */}
      {message && <p style={{ color: 'red' }}>{message}</p>}
    </div>
  );
}

export default Hamburger;
