import React, { useState } from 'react';
import axios from 'axios';

const DataInputForm = () => {
    const [tag, setTag] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
  
    const handleSubmit = async (e) => {
      e.preventDefault();
  
      if (!tag) {
        setMessage('태그를 입력해주세요.');
        return;
      }
  
      setLoading(true);
      setMessage('');
  
      try {
        // 먼저 중복 여부를 체크하는 요청을 보냄
        const checkResponse = await axios.get(`http://localhost:8123/search?tag=${tag}`);
        if (checkResponse.data > 0) {
          setMessage('이미 해당 태그의 데이터가 존재합니다.');
          return;
        }
  
        // 중복되지 않으면 데이터 추가 요청
        const response = await axios.post('http://localhost:8123/search/add', {
          tag: tag.split(',').map(t => t.trim())  // 태그 배열로 처리
        });
  
        setMessage(response.data);  // 성공 메시지
        setTag('');  // 입력 필드 초기화
      } catch (err) {
        setMessage('데이터 추가에 실패했습니다.');
      } finally {
        setLoading(false);
      }
    };
  
    return (
      <div>
        <h1>데이터 추가</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="tag">태그 (쉼표로 구분): </label>
            <input
              type="text"
              id="tag"
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              placeholder="예: java, spring, react"
            />
          </div>
          <div>
            <button type="submit" disabled={loading}>
              {loading ? '추가 중...' : '데이터 추가'}
            </button>
          </div>
        </form>
  
        {message && <p>{message}</p>} {/* 성공/실패 메시지 출력 */}
      </div>
    );
  };
  
  export default DataInputForm;