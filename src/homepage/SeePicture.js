import React, { useEffect, useState } from 'react'
import Layout from '../layouts/Layout'
import { Link } from 'react-router-dom';
import { backend_url } from '../utils';
import { userState } from '../recoil/user';
import { useRecoilState } from 'recoil';
import styles from "./SeePicture.module.css"; // CSS 모듈 import

function SeePicture() {
  const [user] = useRecoilState(userState);
  const [pictures, setPictures] = useState([]);

  useEffect(() => {
    const fetchPictures = async () => {
       const token = localStorage.getItem("accessToken");
      try {
        const response = await fetch(`${backend_url}/api/v1/video/picture?userId=${user.userId}`,{
            headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) throw new Error("서버 응답 오류");

        const data = await response.json();
        setPictures(data);
      } catch (error) {
        console.error("사진 불러오기 실패:", error);
      }
    };

    fetchPictures();
  }, []);

  return (
    <Layout>
      <div className={styles.pictureGrid}>
  
        {pictures.map((pic) => (
                <Link to={`${pic.pictureId}?title=${encodeURIComponent(pic.title)}&pic=${encodeURIComponent(pic.pictureUrl)}`}>
          <div key={pic.pictureId} className={styles.pictureCard}>
            <img
              src={pic.pictureUrl}
              alt={pic.title || "업로드된 사진"}
              className={styles.pictureImg}
            />
            <div className={styles.pictureInfo}>
              <p className={styles.pictureTitle}>{pic.title}</p>
              <p className={styles.pictureMeta}>
                조회수: {pic.views} · 좋아요: {pic.likeCounts}
              </p>
            </div>
          </div>
            </Link>
        ))}
      
      </div>
    </Layout>
  );
}

export default SeePicture;