import React, { useRef, useState } from 'react'
import { likeState } from '../recoil/video';
import { useRecoilState } from 'recoil';
import axios from 'axios';
import { backend_url } from '../utils';
import { userState } from '../recoil/user';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';



const LikeButton = ({ video, userId }) => {
  const [liked, setLiked] = useRecoilState(likeState(video.videoId)); 
  const [isRequestPending, setIsRequestPending] = useState(false);
  const abortControllerRef = useRef(new AbortController()); 
  const debounceTimeoutRef = useRef(null); 
  const [user] = useRecoilState(userState);

  const handleLikeCount = async () => {
    if (isRequestPending) return;

    setIsRequestPending(true);

    // 디바운스 적용
    if (debounceTimeoutRef.current) clearTimeout(debounceTimeoutRef.current);
    
    debounceTimeoutRef.current = setTimeout(async () => {
      const requestData = {
        title: video.title,
        user: userId,
        thumbnailUrl: video.thumbnailUrl,
        videoId: video.videoId,
      };

      if (abortControllerRef.current.signal.aborted) {
        abortControllerRef.current = new AbortController();
      }

      try {
        let response;
        if (liked) {
            const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기
          response = await fetch(`${backend_url}/api/deleteLike/${userId}/${video.videoId}`, {
            method: "DELETE",
            signal: abortControllerRef.current.signal,
             headers: {
  "Content-Type": "application/json",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
},
          });
        } else {
            const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기
          response = await fetch(`${backend_url}/api/saveLikeCount`, {
            method: "POST",
            headers: {
  "Content-Type": "application/json",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
},
            body: JSON.stringify(requestData),
            signal: abortControllerRef.current.signal,
          });
        }

        if (!response.ok) {
          throw new Error(`서버 요청 실패! status: ${response.status}`);
        }

        setLiked(!liked);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("요청 중 오류 발생:", error);
        }
      } finally {
        setIsRequestPending(false);
      }
    }, 300);
  };

  return (
    <button
      onClick={handleLikeCount}
      disabled={!userId}
      className={`${user ? "" : "tooltip"}`}
      style={{backgroundColor:"white", display:"inline"}}
    >
      {liked ? <FontAwesomeIcon icon={faHeart} style={{color:"orange",margin:"0"}} className='likeButton'/>:<FontAwesomeIcon icon={faHeart} className='likeButton'style={{color:"gray" ,margin:"0"
      }} />}
  
    </button>
  );
};

export default LikeButton;
