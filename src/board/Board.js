
import React, { useState } from 'react';
import { useRecoilValue } from 'recoil';
import { userState } from '../recoil/user';
import Header from '../layouts/Header';
import { backend_url } from '../utils';
import { useLocation } from 'react-router-dom';

const Board = () => {
   const location = useLocation();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false); // 로딩 상태 추가
  const [error, setError] = useState(''); // 에러 상태 추가
  const user = useRecoilValue(userState);  // Recoil에서 사용자 정보 가져오기
  console.log(user);  // 콘솔로 사용자 정보 확인
  
  const handleTitleChange = (event) => setTitle(event.target.value);
  const handleDescriptionChange = (event) => setDescription(event.target.value);

  const queryParams = new URLSearchParams(location.search);
  const videoId = queryParams.get('videoId');
  const videoPicture  = queryParams.get('videoPicture')
  const videoUrl  = queryParams.get('videoUrl')

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert('제목과 설명은 필수입니다!');
      return;
    }

    const boardData = { title, description, userId: user.userId,videoId: videoId,videoPicture:videoPicture, videoUrl:videoUrl};

    setLoading(true); // 요청 시작 시 로딩 상태로 설정
    setError(''); // 에러 초기화

    try {
      const response = await fetch(`${backend_url}/api/v1/board/${user.userId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(boardData),
      });

      if (!response.ok) {
        throw new Error(`HTTP 오류! 상태: ${response.status}`);
      }

      const responseData = await response.json();
      console.log('게시판 생성됨:', responseData);
      alert('게시판이 성공적으로 생성되었습니다!');
      setTitle('');
      setDescription('');
    } catch (error) {
      console.error('게시판 생성 중 오류:', error);
      setError('게시판 생성에 실패했습니다. 다시 시도해주세요.'); // 에러 메시지 설정
    } finally {
      setLoading(false); // 요청 완료 후 로딩 상태 해제
    }
  };

  return (
    <div>
      <Header />
      <h2>게시판 만들기</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">제목:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={handleTitleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="description">설명:</label>
          <textarea
            id="description"
            value={description}
            onChange={handleDescriptionChange}
            required
          />
        </div>
       <video src={`${videoUrl}`} poster={`${videoPicture}`} controls></video>
        <button type="submit" disabled={loading}>
          {loading ? '처리 중...' : '제출'} {/* 로딩 상태에 따라 버튼 텍스트 변경 */}
        </button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>} {/* 에러 메시지 표시 */}
    </div>
  );
};

export default Board;
