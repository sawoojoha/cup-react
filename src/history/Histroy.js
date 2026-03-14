import React, { useEffect, useState } from 'react'
import { userState } from '../recoil/user';
import { useRecoilState } from 'recoil';
import { backend_url } from '../utils';
import Header from '../layouts/Header';
import styles from './History.module.css'
import Layout from '../layouts/Layout';
import { Link } from 'react-router-dom';
function History() {
  const [videoData, setVideoData] = useState({ videos: [] });
  const [likeVideoData, setLikeVideoData] = useState({ videos: [] });
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
      const [user] = useRecoilState(userState);
  const userId = user?.userId; // 사용자 ID (예: 사용자 1)
  // getVideoData API 요청
  useEffect(() => {
    if (!user) return;  // user가 없으면 API 요청을 하지 않음
  
    // getVideoData API 요청
    const fetchVideoData = async () => {
         const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기v
      try {
        const response = await fetch(`${backend_url}/api/getVideoData/${userId}`,{
              headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) {
          throw new Error("getVideoData 요청에 실패했습니다.");
        }
        const data = await response.json();
        setVideoData(data || { videos: [] });
        console.log(data)
      } catch (error) {
        setError(error.message);
      }
    };
  
    fetchVideoData();
  }, [userId, user]);  // user 또는 userId가 변경될 때마다 실행

  // getLikeCount API 요청
  useEffect(() => {
    if (!user) return;  // user가 없으면 API 요청을 하지 않음
  const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기v
    // getLikeCount API 요청
    const fetchLikeVideoData = async () => {
      try {
        const response = await fetch(`${backend_url}/api/getLikeCount/${userId}`,{
            headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) {
          throw new Error("getLikeCount 요청에 실패했습니다.");
        }
        const data = await response.json();
        setLikeVideoData(data);
      } catch (error) {
        setError(error.message);
      }
      finally {
      setIsLoading(false); // ✅ 로딩 종료
    }
    };
  
    fetchLikeVideoData();
  }, [userId, user]);  // user 또는 userId가 변경될 때마다 실행

  console.log("videoData:", videoData);
  console.log("likeVideoData:", likeVideoData);


    if (!user) {
    return (
      <div>
        <Layout>
        <p>이 서비스를 이용하기 위해서는 로그인을 해야 합니다</p>
        </Layout>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div>
   <Layout>
        <p>동영상 데이터를 불러오는 중...</p>
             </Layout>
      </div>
    );
  }

  if (error) {
    return (
      <div>
         <Layout>
        <p>오류가 발생했습니다: {error}</p>
             </Layout>
      </div>
    );
  }

  if (!videoData.videos.length) {
    return (
      <div>
        <Header />
        <p>동영상 데이터가 없습니다.</p>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <h1>사용자별 동영상 데이터</h1>
      <h2>시청 기록</h2>
      <div className={styles.historyContainer}>
        {videoData.videos.map((video, index) => (
          <Link to={`/watch?videoId=${video.videoId}`} key={index} className={styles.videoCard} >
            <img src={video.thumbnail} alt="Thumbnail" className={styles.thumbnail} />
            <div className={styles.videoInfo}>
              <div className={styles.videoTitle}>{video.title}</div>
              <div className={styles.videoUser}>사용자 ID: {video.user}</div>
            </div>
          </Link>
        ))}
      </div>

      <h2>좋아요한 영상들</h2>
      <div className={styles.historyContainer}>
        {likeVideoData.videos.length > 0 ? (
          likeVideoData.videos.map((video, index) => (
             <Link to={`/watch?videoId=${video.videoId}`} key={index} className={styles.videoCard} >
              <img src={video.thumbnail} alt="Thumbnail" className={styles.thumbnail} />
              <div className={styles.videoInfo}>
                <div className={styles.videoTitle}>{video.title}</div>
                <div className={styles.videoUser}>비디오 ID: {video.videoId}</div>
              </div>
            </Link>
          ))
        ) : (
          <p>좋아하는 비디오가 없습니다.</p>
        )}
      </div>
    </div>
  );
}

export default History