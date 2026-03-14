import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';
import { backend_url } from '../utils';
import VideoSkeleton from './VideoSkeleton';


function  IdonKnow() {
  const [videos, setVideos] = useState([]);
  const [hoveredVideoId, setHoveredVideoId] = useState(null);
  const [loading, setLoading] = useState(true); // 로딩 상태 추가

  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const loadMoreRef = useRef(null);

  // 데이터 fetch
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true); // 로딩 시작
      const response = await fetch(`${backend_url}/api/v1/search/top`);
      const data = await response.json();
      setVideos(data);
      console.log(data)
      setLoading(false); // 로딩 종료
    };

    fetchData();
  }, []);

  // IntersectionObserver (페이지 변경)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && currentPage < totalPages - 1) {
          setCurrentPage((prevPage) => prevPage + 1);
        }
      },
      { threshold: 1.0 }
    );

    if (loadMoreRef.current) observer.observe(loadMoreRef.current);
    return () => {
      if (loadMoreRef.current) observer.unobserve(loadMoreRef.current);
    };
  }, [currentPage, totalPages]);

  // 시간 표시
  function timeAgo(uploadedTime) {
    const now = new Date();
    const uploadedDate = new Date(uploadedTime);
    const seconds = Math.floor((now - uploadedDate) / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return "방금 전";
    if (minutes < 60) return "방금 전";
    if (hours < 24) return `${hours}시간 전`;
    return `${days}일 전`;
  }

  // 재생 시간 포맷
  function formatDuration(duration) {
    const totalSeconds = Math.floor(duration);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  }

  return (
    <>
      {/* 태그 리스트 */}
      <div className="tagList">
        {(() => {
          const allTags = videos.flatMap((video) => {
            if (typeof video.tag === "string")
              return video.tag.split(",").map((t) => t.trim()).filter(Boolean);
            if (Array.isArray(video.tag))
              return video.tag.map((t) => t.trim()).filter(Boolean);
            return [];
          });
          const uniqueTags = Array.from(new Set(allTags));
          return uniqueTags.map((tag) => (
            <Link
              key={tag}
              to={`/search/tag/${encodeURIComponent(tag)}`}
              className="tag"
            >
              {tag}
            </Link>
          ));
        })()}
      </div>

      {/* 비디오 그리드 */}
      <div className={styles.bigVideoContainer}>
        {loading
          ? Array.from({ length: 10 }).map((_, idx) => <VideoSkeleton key={idx} />)
          : videos.map((video) => (
              <div className={styles.videoContainer} key={video.id}>
                <div className={styles.thumbnailWrapper}>
                  <Link
                    to={`/watch?videoId=${video.id}`}
                    className={styles.linkWrapper}
                  >
                    <img
                      src={video.thumbnailUrl}
                      className={styles.thumbnail}
                      alt="Thumbnail"
                    />
                    <p className={styles.durationCover}>
                      {formatDuration(video.duration)}
                    </p>
                  </Link>

                  {hoveredVideoId === video.videoId && (
                    <div className={styles.previewWrapper}></div>
                  )}
                </div>

                <div className={styles.Idonknow}>
                  <Link to={`/UserProfile/${video.userId}`}>
                    <img
                      src={video.userPicture}
                      className={styles.homeUser}
                      style={{ }}
                    />
                  </Link>
                  <div className={styles.Idontknow}>
                    <span className={styles.videoTitle}>{video.title}</span>
                  </div>
                </div>

        <span style={{display:"flex"}}>
                <span className={styles.videoDetail} style={{ left: "95px" }}>
                  조회수 {video.views}/
                </span>
                <span className={styles.videoDetail} style={{ left: "100px" }}>
                  {timeAgo(video.regDate)}
                </span>
                </span>
              </div>
            ))}

        <div
          ref={loadMoreRef}
          style={{ height: "20px", background: "black" }}
        />
      </div>
    </>
  );
}

export default IdonKnow;