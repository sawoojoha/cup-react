import React, { useEffect, useState, useRef } from 'react';
import { userState } from '../recoil/user';
import { useRecoilState } from 'recoil';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';
import TagList from './TagList';
import Totest from './Totest';
import { backend_url } from '../utils';

function ToToTest() {
  const [user] = useRecoilState(userState);
  const [videos, setVideos] = useState([]);
  const [hoveredVideoId, setHoveredVideoId] = useState(null);
  const [videoStates, setVideoStates] = useState({});
  const videoRefs = useRef({});

  const [currentPage, setCurrentPage] = useState(0);  // 현재 페이지 상태
  const [totalPages, setTotalPages] = useState(0);  // 전체 페이지 수 상태
  const loadMoreRef = useRef(null);  // IntersectionObserver용 ref



  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await fetch(`${backend_url}/api/v1/video/videos/page?page=${currentPage}&size=5`);
        const data = await response.json();

        const newVideos = data.content;  // 비디오 목록
        const totalPages = data.totalPages;  // 전체 페이지 수

        // currentPage가 0일 때는 기존 비디오 목록을 리셋하고, 그 외에는 새로운 비디오 목록만 추가
        setVideos(prevVideos => {
          if (currentPage === 0) {
            return newVideos;  // 첫 페이지일 경우 새로운 목록만 덮어씀
          }
          
          // 그 외에는 기존 목록에 새 비디오 추가, 중복된 비디오는 제외
          const newVideoIds = newVideos.map(video => video.videoId);
          const updatedVideos = [
            ...prevVideos.filter(video => !newVideoIds.includes(video.videoId)),  // 기존 비디오 목록에서 중복 제거
            ...newVideos  // 새 비디오 목록 추가
          ];
          return updatedVideos;
        });

        setTotalPages(totalPages);  // 전체 페이지 수 설정
      } catch (error) {
        console.error("Error fetching videos:", error);
      }
    };

    fetchVideos();  // 비디오 데이터를 가져옴
  }, [currentPage]);  // currentPage가 변경될 때마다 호출

  // IntersectionObserver 설정 (스크롤을 감지하여 페이지 변경)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && currentPage < totalPages - 1) {
          setCurrentPage(prevPage => prevPage + 1);  // 페이지 증가
        }
      },
      { threshold: 1.0 }  // 100% 보였을 때 trigger
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);  // loadMoreRef에 관찰을 설정
    }

    return () => {
      if (loadMoreRef.current) {
        observer.unobserve(loadMoreRef.current);  // 컴포넌트 언마운트 시 관찰 종료
      }
    };
  }, [currentPage, totalPages]);  // currentPage와 totalPages가 변경될 때마다 실행



  function formatDuration(duration) {
    // 초 단위로 변환
    const totalSeconds = Math.floor(duration);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
  
    // '0:00' 형식으로 변환
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }

  function timeAgo(uploadedTime) {
    const now = new Date();
    const uploadedDate = new Date(uploadedTime);
    
    const seconds = Math.floor((now - uploadedDate) / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
  
    if (minutes < 1) {
      return '방금 전'; // 1분 미만
    } else if (minutes < 60) {
      return '방금 전'; // 20분 미만
    } else if (hours < 24) {
      return `${hours}시간 전`; // 24시간 미만
    } else {
      return `${days}일 전`; // 24시간 이상
    }
  }







  const handleSliderChange = (videoId, e) => {
    const newTime = (e.target.value / 100) * (videoStates[videoId]?.duration || 0);
    setVideoStates((prevStates) => ({
      ...prevStates,
      [videoId]: {
        ...prevStates[videoId],
        currentTime: newTime
      }
    }));
    if (videoRefs.current[videoId]) {
      videoRefs.current[videoId].currentTime = newTime;
    }
  };
  if (!user) {
    return null;  // user가 없으면 아무것도 렌더링하지 않음
  }
  



  const handleTimeUpdate = (videoId) => {
    if (videoRefs.current[videoId]) {
      const currentTime = videoRefs.current[videoId].currentTime;
      setVideoStates((prevStates) => {
        const currentState = prevStates[videoId] || {};
        if (currentState.currentTime === currentTime) return prevStates; // 변경 없으면 그대로 반환
        return {
          ...prevStates,
          [videoId]: { ...currentState, currentTime },
        };
      });
    }
  };

  const handleSliderClick = (e) => {
    e.stopPropagation(); // 클릭 이벤트 전파 방지
  };

  const handleVideoClick = (videoId) => {
    // 비디오를 클릭했을 때 링크로 이동
    window.location.href = `/ToTest?videoId=${videoId}`;
  };


  const handleVideoReady = (videoId) => {
    if (videoRefs.current[videoId]) {
      setVideoStates((prevStates) => ({
        ...prevStates,
        [videoId]: {
          ...prevStates[videoId],
          duration: videoRefs.current[videoId].duration,
          currentTime: videoRefs.current[videoId].currentTime,
          isReady: true, // 추가로 준비 상태를 저장할 수 있음
        },
      }));
    }
  };

  return (
    <div className={styles.bigVideoContainer}>
      {videos.map((video) => (
        <div className={styles.videoContainer} key={video.videoId}>
          <div
            className={styles.thumbnailWrapper}
            onMouseEnter={() => setHoveredVideoId(video.videoId)}
            onMouseLeave={() => setHoveredVideoId(null)}
            onClick={() => handleVideoClick(video.videoId)}
          >
            <Link to={`ToTest?videoId=${video.videoId}`} className={styles.linkWrapper}>
              <img
                src={video.thumbnailUrl}
                className={styles.thumbnail}
                alt="Thumbnail"
              />
              <p className='duration'>{formatDuration(video.duration)}</p>
            </Link>
            {hoveredVideoId === video.videoId && (
              <div className={styles.previewWrapper}>
                <video
                  src={video.videoUrl}
                  className={styles.previewVideo}
                  muted
                  preload="none"
                  autoPlay
                  ref={(el) => (videoRefs.current[video.videoId] = el)}
                  onCanPlay={() => handleVideoReady(video.videoId)} // 수정된 부분
                  onTimeUpdate={() => handleTimeUpdate(video.videoId)}
                />
                <div className={styles.sliderContainer}>
                  <div
                    className={styles.sliderBlock}
                    onClick={handleSliderClick} // 슬라이더 클릭 시 링크 클릭 방지
                  >
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={(videoStates[video.videoId]?.currentTime / (videoStates[video.videoId]?.duration || 1)) * 100 || 0}
                      className={styles.slider}
                      onChange={(e) => handleSliderChange(video.videoId, e)}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
          <p className={styles.videoTitle} onClick={(e) => handleVideoClick(video.videoId)}>
            {video.title}
          </p>
          <Link to={`/UserProfile/${video.userid}`}>
            {user && <img src={video.userPicture} className='homeUser' />}
          </Link>
          <p>views : {video.views}</p>
          <p className={styles.uploadTime}>{timeAgo(video.regDate)}</p>
        </div>
      ))}
      <TagList />
      <div ref={loadMoreRef} style={{ height: '20px', background: 'black' }} />
    </div>
  );
}

export default ToToTest;
