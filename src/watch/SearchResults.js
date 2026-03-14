import React, { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom';
import { userState } from '../recoil/user';
import { useRecoilState } from 'recoil';
import Watchheader from '../layouts/Watchheader';
import Header from '../layouts/Header';
import styles from './Search.module.css'
import { backend_url } from '../utils';


const SearchResults = () => {
    const [user] = useRecoilState(userState);
    const location = useLocation();
    const query = new URLSearchParams(location.search).get('s'); // 쿼리 문자열에서 검색어 가져오기
    const [videos, setVideos] = useState([]);
    const [hoveredVideoId, setHoveredVideoId] = useState(null);
    const videoRefs = useRef({});
    const [videoStates, setVideoStates] = useState({});


    useEffect(() => {
        const fetchData = async () => {
          if (user && user.userId) {
            try {
              const response = await fetch(`${backend_url}/api/v1/video/all`);
              const data = await response.json();
              console.log(data);
              setVideos(data);
            } catch (error) {
              console.error('Error fetching data:', error);
            }
          }
        };
    
        fetchData();
      }, [user]);


   // 검색어와 일치하는 비디오 필터링
   const filteredVideos = videos.filter(video => 
    video.title.toLowerCase().includes(query.toLowerCase())
);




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

  const handleVideoLoadedMetadata = (videoId) => {
    if (videoRefs.current[videoId]) {
      setVideoStates((prevStates) => ({
        ...prevStates,
        [videoId]: {
          ...prevStates[videoId],
          duration: videoRefs.current[videoId].duration,
          currentTime: videoRefs.current[videoId].currentTime
        }
      }));
    }
  };

  const handleTimeUpdate = (videoId) => {
    if (videoRefs.current[videoId]) {
      setVideoStates((prevStates) => ({
        ...prevStates,
        [videoId]: {
          ...prevStates[videoId],
          currentTime: videoRefs.current[videoId].currentTime
        }
      }));
    }
  };

  const handleSliderClick = (e) => {
    e.stopPropagation(); // 클릭 이벤트 전파 방지
  };

  const handleVideoClick = (videoId) => {
    // 비디오를 클릭했을 때 링크로 이동
    window.location.href = `/watch?videoId=${videoId}`;
  };



    return (
        <div>
           <Header />
            <h2>검색 결과: "{query}"</h2>
            <div className={styles.videoContainer}>
                {filteredVideos.length > 0 ? (
                    filteredVideos.map(video => (
                        <li key={video.videoId} className={styles.videoContainer}>
                            <div 
                                className={styles.thumbnailWrapper}
                                onMouseEnter={() => setHoveredVideoId(video.videoId)}
                                onMouseLeave={() => setHoveredVideoId(null)}
                                onClick={() => handleVideoClick(video.videoId)}
                            >
                                <p>{video.duration}</p>
                                <Link to={`/watch?videoId=${video.videoId}`} className={styles.linkWrapper}>
                                    <img
                                        src={video.thumbnailUrl}
                                        className={styles.thumbnail}
                                        alt={video.title}
                                    />
                                </Link>
                                {hoveredVideoId === video.videoId && (
                                    <div className={styles.previewWrapper}>
                                        <video
                                              src={video.videoUrl}
                                              className={styles.previewVideo}
                                              muted
                                              preload="metadata"
                                              autoPlay
                                              ref={(el) => (videoRefs.current[video.videoId] = el)}
                                              onLoadedMetadata={() => handleVideoLoadedMetadata(video.videoId)}
                                              onTimeUpdate={() => handleTimeUpdate(video.videoId)}
                                        />
                                         <p className={styles.durationCover}>{video.duration}</p>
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
                                        {/* 슬라이더 및 기타 UI 요소 */}
                                    </div>
                                )}
                            </div>
                            <p className={styles.videoTitle} onClick={() => handleVideoClick(video.videoId)}>
                                {video.title}
                            </p>
                        </li>
                    ))
                ) : (
                    <li>검색 결과가 없습니다.</li>
                )}
            </div>
        </div>
    );
};

export default SearchResults;