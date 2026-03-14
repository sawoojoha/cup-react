import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom';
import { backend_url } from '../utils';
import Header from '../layouts/Header';
import { userState } from '../recoil/user';
import { useRecoilState } from 'recoil';
import styles from "../homepage/Home.module.css"



export const Google = () => {
  const [user] = useRecoilState(userState);
  const [videos, setVideos] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [hoveredVideoId, setHoveredVideoId] = useState(null);
  const videoRefs = useRef({});
  const [videoIds, setVideoIds] = useState(new Set());
  const observerRef = useRef(null);
  const videosPerPage = 20; // 한 페이지에 표시할 비디오 개수

  const formatDuration = (duration) => {
    const totalSeconds = Math.floor(duration);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const timeAgo = (uploadedTime) => {
    const now = new Date();
    const uploadedDate = new Date(uploadedTime);
    const seconds = Math.floor((now - uploadedDate) / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return '방금 전';
    if (minutes < 60) return `${minutes}분 전`;
    if (hours < 24) return `${hours}시간 전`;
    return `${days}일 전`;
  };

  const fetchVideos = async () => {
    if (!hasMore || loading) return;

    setLoading(true);

    const response = await fetch(
      `${backend_url}/api/v1/video/sex?size=${videosPerPage}`
    );
    const data = await response.json();
    console.log(data);
    setLoading(false);

    if (data.length > 0) {
      const newVideos = data.filter((video) => !videoIds.has(video.videoId));
      
      if (newVideos.length > 0) {
        setVideos((prev) => [...prev, ...newVideos]);

        // 기존의 videoIds와 새로운 비디오 IDs를 병합하여 업데이트
        setVideoIds((prev) => new Set([...prev, ...newVideos.map((video) => video.videoId)]));

        // hasMore가 false가 되지 않도록 관리
        if (videos.length + newVideos.length >= 13) {
          setHasMore(false);
        }
      }
    } else {
      setHasMore(false);
    }
  };

  // Intersection Observer 설정
  const handleObserver = (entries) => {
    const target = entries[0];
    if (target.isIntersecting && !loading) {
      fetchVideos(); // 비디오를 가져오는 함수를 호출
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(handleObserver, {
      threshold: 0,
    });

    const observerTarget = observerRef.current; // ref로 지정한 요소를 관찰 대상으로 설정
    if (observerTarget) {
      observer.observe(observerTarget);
    }

    // Cleanup function
    return () => {
      if (observerTarget) {
        observer.unobserve(observerTarget);
      }
    };
  }, []);

  useEffect(() => {
    // 초기 비디오 로드
    fetchVideos();
  }, []);

  return (
    <div>
      <Header />
      {videos.map((video) => ( // 모든 비디오를 표시
        <div className={styles.videoContainer} key={video.videoId}>
          <div className={styles.thumbnailWrapper}
            onMouseEnter={() => setHoveredVideoId(video.videoId)}
            onMouseLeave={() => setHoveredVideoId(null)}>
            <Link to={`/watch?videoId=${video.videoId}`} className={styles.linkWrapper}>
              <img src={video.thumbnailUrl} className={styles.thumbnail} alt="Thumbnail" />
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
                />
              </div>
            )}
          </div>
          <p className={styles.videoTitle} onClick={() => window.location.href = `/watch?videoId=${video.videoId}`}>
            {video.title}
          </p>
          <Link to={`/UserProfile/${video.userid}`}>
            <img src={video.userPicture} className='homeUser' />
          </Link>
          <p>views: {video.views}</p>
          <p className={styles.uploadTime}>{timeAgo(video.regDate)}</p>
        </div>
      ))}
      {!hasMore && <p>더 이상 비디오가 없습니다.</p>}
      <div id="observer" ref={observerRef} style={{ height: '1px' }} /> {/* 관찰 대상 요소 */}
    </div>
  );
};