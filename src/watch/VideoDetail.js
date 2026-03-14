import React, { useEffect, useState, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { backend_url, fetchComments } from '../utils';
import { userState } from '../recoil/user';
import { useRecoilState } from 'recoil';
import LikeButton from './LikeButton';
import RedisComment from './RedisComment';
import HeaderDetail from '../layouts/HeaderDetail';
import Hambuger from './Hambuger';
import VideoDozen from './VideoDozen';
import UpdateSearch from './UpdateSearch';
import axios from 'axios';
import Ad from '../homepage/Ad';

const VideoDetail = () => {
    const [video, setVideo] = useState(null);
    const [params] = useSearchParams();
    const videoId = params.get("videoId");
    const videoRef = useRef(null);
    const [user, setUser] = useRecoilState(userState);
const [checking, setChecking] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isHalfTimePassed, setIsHalfTimePassed] = useState(false);
    const [sideVideo, setSidevideo] = useState([])

  const [comments, setComments] = useState([]);
 useEffect(() => {
    fetchComments(videoId, setComments);
  }, [videoId]);



            //비디오 데이터 받기
            useEffect(() => {
                const getData = async () => {

                  const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기
                    try {
                        const response = await fetch(`${backend_url}/api/v1/video/${videoId}`,{
                               credentials: "include", // ✅ 세션 사용 시 필수

                              headers: { Authorization: `Bearer ${token}` },
                        });
                        const video = await response.json();
                        setVideo(video);
                        if (videoRef.current) {
                            videoRef.current.addEventListener('loadedmetadata', () => {
                                console.log('비디오의 재생 시간:', videoRef.current.duration);
                            });
                        }
                    } catch (error) {
                        console.error('Error fetching video data:', error);
                    }
                };
                getData();
            }, [videoId]);



            useEffect(() => {
              const fetchSortedVideos = async () => {
                try {
                  const response = await axios.get(`${backend_url}/api/v1/setting/sorted?order=asc`);
                  setSidevideo(response.data);
                } catch (error) {
                  console.error('조회수 정렬된 영상 데이터를 불러오는데 실패했습니다.', error);
                } 
              };
          
              fetchSortedVideos();
              console.log(sideVideo)
            }, []);



    const handlePlay = () => {
        setIsPlaying(true); // 비디오가 재생 중임을 설정
        setIsHalfTimePassed(false); // 반이 지났다는 상태 초기화
    };

    const handlePause = () => {
        setIsPlaying(false); // 비디오가 멈춘 상태
    };

    const handleEnded = () => {
        setIsPlaying(false); // 비디오가 끝난 상태
        setIsHalfTimePassed(false); // 상태 초기화
    };



//비디오 저장 로직
const handleVideoClick = async () => {
    const requestData = {
      videoId: video.videoId,
      user: user?.userId, // 사용자 이름
    };
const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기
    try {
      const response = await fetch(`${backend_url}/api/saveVideoData`, {
        method: "POST",
            credentials: "include", // ✅ 세션 사용 시 필수

      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }), // ✅ JWT 추가
      },
        body: JSON.stringify(requestData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

    } catch (error) {
      console.error("데이터 전송 중 오류 발생:", error);
    }
  };

  // videoId가 있을 때만 실행되도록 조건 추가
  useEffect(() => {
    if (video && video.videoId) {  // video와 videoId가 있을 때만 실행
      handleVideoClick();
    }
  }, [video]); // video가 변경될 때마다 실행


  

    if (!video) {
        return null;
    }


    return (
  
        <div className="watchVideoContainer">
            <div className='header' spellCheck="false">
          <HeaderDetail />
          </div>
       
            <span style={{display:"flex", marginTop:"20px"}}>
                <Ad
                    url={video.videoUrl}
                    autoPlay
                    controls
                    className='watchVideo'
                    ref={videoRef}
                    onPlay={handlePlay}
                    onPause={handlePause}
                    onEnded={handleEnded}
                />
                  <VideoDozen sideVideo={sideVideo} videoId={videoId} />
            </span>


            <div style={{position:"relative" , top:"-50px"}}>
              <h2 className='watchVideoTitle'>{video.title}</h2>
  
             <Link to={`/UserProfile/${video.userid}`}><img src={video.userPicture} className='homeUser' style={{marginLeft:"10px", marginTop:"px"}} />
              </Link>  
            
           
              <p style={{bottom:"26px", }} className='watchDetail'> {video.userName}</p>
              <p className='watchDetail' style={{bottom:"26px", left:"190px"}}>조회수 : {video.views} </p>
              <p className='watchDetail' style={{bottom:"26px", left:"350px"}}>좋아요 수 : {video.likeCounts}</p>
              <p className='watchDetail'  style={{bottom:"26px", left:"560px"}}><Link to={`/board?videoId=${videoId}&videoPicture=${video.thumbnailUrl}&videoUrl=${video.videoUrl}`} >글쓰기 </Link></p>
               <div>
     
         <LikeButton video={video}  userId={user?.userId} disabled={!user?.userId} className={` ${user ? '' : 'tooltip'}`}   >
          <span class="tooltiptext tooltip-top">{'로그인을 해야 이용할 수 있는 서비스 입니다'}</span>
          </LikeButton>
          </div>
          <div>
          <div>
{video.tag 
  ? video.tag.split(',').map((tag, index) => (
      <Link 
        to={`/search/tag/${tag.trim()}`} 
        key={index}
        style={{ 
          marginLeft: index === 0 ? "100px" : "80px", 
          textDecoration: "none", 
          color: "blue", 
          position: "relative", 
          top: "-10px" 
        }}
      >
        #{tag.trim()}
      </Link>
    ))
  : <div>태그가 없습니다</div>
}
</div>
</div>
          </div>
       
        </div>
    );
};

export default VideoDetail;