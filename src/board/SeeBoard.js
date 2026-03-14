import React, { useState, useEffect } from 'react';
import { userState } from '../recoil/user';
import { useRecoilState } from 'recoil';
import Header from '../layouts/Header';
import { Link } from 'react-router-dom';
import styles from "./Board.module.css"
import { backend_url } from '../utils';
import Stream from '../watch/Stream';
import axios from 'axios';
import Detail from '../layouts/Detail';

export const SeeBoard = () => {
  const [user] = useRecoilState(userState);
  const [boards, setBoards] = useState([]); // 게시판 데이터를 저장할 상태
  const [hasError, setHasError] = useState(false); // 에러 알림 표시 여부

  
  // 모든 게시판을 가져오는 함수
  const fetchBoards = async () => {
    try {
      const response = await fetch(`${backend_url}/api/v1/board`);
      if (!response.ok) {
        throw new Error('게시판 데이터를 가져오는 데 실패했습니다.');
      }
      const boardsData = await response.json();
      console.log(boardsData);
      setBoards(boardsData); // 상태 업데이트
    } catch (error) {
      console.error('게시판 데이터 로드 오류:', error);
       if (!hasError) {
        alert('게시판을 불러오는 데 문제가 발생했습니다.');
        setHasError(true); // 다시 알림 뜨지 않도록 설정
      }
    }
  };

  useEffect(() => {
    fetchBoards();
  }, []);




  return (
    <div>
      <Header />
      <div>
        <Link to="/"> 
          <div className={styles.textContainer}></div>
        </Link>
      </div>

      <div className={styles.container} spellCheck="false">
        <div className={styles.boardList}>
          <h2>게시판</h2>
          <Link to='/board' className={`send-button ${user ? '' : 'tooltip'}`}   disabled={!user}>작성하기
          {!user && ( // user가 없을 때만 보이도록 설정
        <span className="tooltiptext tooltip-top">
          {'로그인을 해야 이용할 수 있는 서비스 입니다'}
        </span>
      )}
      </Link>
          <ul>
            {boards.map((board, index) => (
              <Link   to={`/board/${board.id}?title=${encodeURIComponent(board.title)}&description=${encodeURIComponent(board.description)}&videoPicture=${encodeURIComponent(board.videoPicture)}
              &videoUrl=${encodeURIComponent(board.videoUrl)}`}
              className={styles.boardCard}>
              <li key={index} >
              
                <div>{board.title}</div>
          
 
              </li>
              </Link>
            ))}
          </ul>
        </div>
      </div>
         <div>
         
        
      </div>

      <Stream />
          
    </div>
  );
};
export default SeeBoard;