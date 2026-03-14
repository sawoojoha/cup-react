
import React, { useEffect, useState, useRef } from 'react';
import Layout from '../layouts/Layout';
import { userState } from '../recoil/user';
import { useRecoilState } from 'recoil';
import { Link, useParams } from 'react-router-dom';
import { backend_url } from '../utils';
import styles from '../homepage/Home.module.css';

function GetProfile() {
    const { id } = useParams(); // URL에서 id 추출
    const [user] = useRecoilState(userState);
  const [videos, setVideos] = useState([]);
  const [hoveredVideoId, setHoveredVideoId] = useState(null);
  const [videoStates, setVideoStates] = useState({});
  const videoRefs = useRef({});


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


  useEffect(()=>{
    const getGet = async () => {
      const getUser = await fetch(`${backend_url}/api/v1/video?userId=${id}`, {
        redirect: "manual"
      });
      const data = await getUser.json(); // 응답 본문을 JSON으로 변환
      setVideos(data);
      console.log(data)
    }
    getGet();
  },[] );
  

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

          {videos.map((video) => (
      <div
        className={styles.videoContainer}
         >
          <div style={{backgroundColor:"black",zIndex:"1"  , display: "flex",  alignItems: "center", justifyContent: "center"}}>
            <img src={video.userPicture} style={{width:"200px", height:"200px" , borderRadius:"50%",zIndex:"10" ,   objectFit: "cover" }} />
            </div>
        <div className={styles.thumbnailWrapper}    key={video.videoId}
  onMouseEnter={() => setHoveredVideoId(video.videoId)}
        onMouseLeave={() => setHoveredVideoId(null)}
        onClick={() => handleVideoClick(video.videoId)} >
          <Link to={`/watch?videoId=${video.videoId}`} className={styles.linkWrapper}>
        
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
                preload="metadata"
                autoPlay
                ref={(el) => (videoRefs.current[video.videoId] = el)}
                onLoadedMetadata={() => handleVideoLoadedMetadata(video.videoId)}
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
        <p className={styles.videoTitle }
        onClick={(e) => {
       handleVideoClick(video.videoId);
          }} >  {video.title} </p>
          <Link to={`/UserProfile/${video.userid}`}><img src={video.userPicture} className='homeUser'/></Link>
          <p>views : {video.views}</p>
          <p className={styles.uploadTime}>{timeAgo(video.regDate)}</p>
      </div>
    ))}
    </div>
  )
}

export default GetProfile