import React, { useEffect, useRef, useState } from 'react'
import styles from './Image.module.css';
import { Link, NavLink } from 'react-router-dom';
import { backend_url } from '../utils';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
function Image({user}) {

    const [pictures, setPictures] = useState([]); // ← 이렇게 수정
  const [topVideos, setTopVideos] = useState([]);

 useEffect(() => {
  let isMounted = true;

  const fetchTopVideos = async () => {
    try {
      const res = await fetch(`${backend_url}/api/v1/search/top`);

      if (!res.ok) {
        if (isMounted) setTopVideos([]);
        return;
      }

      const data = await res.json();

      if (isMounted) {
        setTopVideos(Array.isArray(data) ? data : []);
        console.log("✅ 서버에서 받은 데이터:", data);
      }
    } catch (err) {
      console.error("❌ 데이터 불러오기 실패:", err);
      if (isMounted) setTopVideos([]);
    }
  };

  fetchTopVideos();

  return () => {
    isMounted = false;
  };
}, [backend_url]); // 의존성만 명확히

const inputRef = useRef(null);



useEffect(() => {
    if (!user?.userId) return;

    const fetchPictures = async () => {
      try {
          const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기
        const response = await fetch(`${backend_url}/api/v1/video/picture?userId=${user.userId}`,{
             headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) {
          throw new Error("서버 응답 오류");
        }
        const data = await response.json();
        setPictures(data);
      } catch (error) {
        console.error("사진 불러오기 실패:", error);
      }
    };

    fetchPictures();
  }, []);




    async function pictureUpload(e){
    
      e.preventDefault();
      
    
      const formData = new FormData();
      Object.keys(e.target.files).map((key)=>
        formData.append("files", e.target.files[key]))
    
      
      try{
          const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기
      const response = await fetch(`${backend_url}/api/v1/video/upload/picture?userId=${user.userId}`,
      {method:"POST",  headers: { Authorization: `Bearer ${token}` },body: formData, // FormData 객체를 body로 전달
      })
      e.target.value = ""
      const data = await response.json();
      console.log(data); // 서버에서 반환한 데이터 로깅
      setPictures(data)
      
      }catch(e){
      console.log("이상함")
      }}
    



  return (
    <div className={styles.imageBox}>
        <Link to="/picture"style={{float:"right", width:"120px"}}><div type="button"><FontAwesomeIcon icon={faArrowRight}></FontAwesomeIcon></div></Link>
        <button  type="button"   onClick={() => {  inputRef.current.click(); }} style={{width:"160px", position:"relative", left:"30px", top:"10px", borderRadius:"80px"}}>  사진 업로드 </button>

      <input   type="file"  multiple  accept="image/*" ref={inputRef}  style={{ display: "none" }}  onChange={pictureUpload} />

         {/* 업로드된 사진 컨테이너 */}
         <div  className={styles.imageContainer}  >
        {pictures.map((pic) => (
       <NavLink to='/picture'>
          <div  key={pic.pictureId}  >
            
            <img
              src={pic.pictureUrl}
              alt={pic.title || "업로드된 사진"}
              style={{     width: "100%",            // 부모 div에 맞춤
    height: "240px",           // 세로는 비율에 따라 자동 조절    // 너무 길어지지 않도록 제한
    objectFit: "contain",     // 이미지 전체가 보이도록 (잘리지 않음)
    borderRadius: "6px",
    display: "block",         // 줄바꿈 문제 방지
    margin: "0 auto" }}
            />
            <div style={{ marginTop: "8px" }}>
     
      
            </div>
          </div>
          </NavLink>
        ))}
    </div>



<div className={styles.HotBox}>
  <h2>🔥 10분 단위 인기 영상 Top </h2>

  {Array.isArray(topVideos) && topVideos.length > 0 ? (
    <ul style={{ display: "flex", justifyContent: "space-evenly", width: "100%",}}>
      {topVideos.map((video) => {
        if (!video?.id) return null; // 핵심 방어

        return (
          <li key={video.id}>
            <br />

            <Link
              to={`/watch?videoId=${video.id}`}
              className={styles.linkWrapper}
            >
              <img
                src={video.thumbnailUrl || "/img/default-thumbnail.png"}
                className={styles.thumbnail}
                style={{width:"150px",height:"100px"}}
                alt={video.title || "video thumbnail"}
                onError={(e) => {
                  e.currentTarget.src = "/img/default-thumbnail.png";
                }}
              
              />
            </Link>

            <div className={styles.Idontknow}>
              <span className={styles.videoTitle} style={{width:"140px"}}>
                {video.title || "제목 없음"}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  ) : (
    <p style={{ textAlign: "center", opacity: 0.6 }}>
      아직 인기 영상이 없습니다.
    </p>
  )}
</div>

    </div>
  )
}
export default Image