import React, { useEffect, useState,useRef } from 'react';
import { formatDate } from '../utils/utils';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import { isDropMenuOpenState, isEditingState, modalActivceState } from '../recoil/channel';
import {useNavigate } from "react-router-dom";
import { userState } from '../recoil/user';
import { data } from 'autoprefixer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faX } from '@fortawesome/free-solid-svg-icons';
import { backend_url } from '../utils';



const VideoList = ({ video, selected,  checkHandler, setSelectedVideo, uploadingVideos}) => {
  const navigate = useNavigate();
  const isSetEditing = useSetRecoilState(isEditingState);
  const [videos, setVideos] = useState([]);
  const user = useRecoilValue(userState);
  const [loadedImages, setLoadedImages] = useState(new Set()); // 로딩된 이미지 추적
useEffect(() => {

  const getGet = async () => {

    const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기

    try {

      const res = await fetch(
        `${backend_url}/api/v1/video?userId=${user.userId}`,
        {
          method: "GET",

          // ✅ Authorization 헤더 추가
          headers: token
            ? { Authorization: `Bearer ${token}` }
            : {},

          // ❌ redirect: "manual" 제거 권장
        }
      );

      // ✅ 토큰 만료 처리
      if (res.status === 401) {

        console.log("토큰 만료");

        localStorage.removeItem("accessToken");

        // 필요하면:
        // setUser(null);
        // navigate("/login");

        return;
      }

      // ✅ 실패 상태 처리
      if (!res.ok) {

        console.log("요청 실패:", res.status);

        return;
      }

      // ✅ 204 No Content 방어
      if (res.status === 204) {

        setVideos([]);

        return;
      }

      const data = await res.json();

      setVideos(data);

    } catch (e) {

      console.error("fetch 오류:", e);

    }

  };

  if (user?.userId) {
    getGet();
  }

}, [user?.userId]);

  
  useEffect(() => {
    // 선택된 비디오 ID를 출력하여 제대로 선택되고 있는지 확인
    console.log("Selected Videos:", selected);
  }, [selected]);



  const gcpDeleteMultiple = async () => {
    if (selected.length === 0) {
      alert("삭제할 비디오를 선택하세요.");
      return;
    }

    const confirmDelete = window.confirm("선택한 비디오를 모두 삭제하시겠습니까?");
    if (!confirmDelete) return;

    try {
      const response = await fetch(`${backend_url}/api/v1/video/delete`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(selected),
      });

      if (response.ok) {
        alert("선택된 비디오가 삭제되었습니다.");
        window.location.reload();
      }
    } catch (error) {
      console.error("Error deleting videos:", error);
    }
  };


  const gcpDelete = async (videoId) => {
    try {
      const response = await fetch(`${backend_url}/api/v1/video/delete/${videoId}`, {
        method: 'DELETE',
      });
         deleteSetting(videoId)
      if (response.ok) {
        // 삭제가 성공적으로 완료된 경우 페이지 새로고침
        window.location.reload();
        alert('성공적으로 삭제되었습니다!');
      } else {
        console.error('Failed to delete video:', response.statusText);
      }
    } catch (error) {
      console.error('Error deleting video:', error);
    }
  };

  const handleDelete = (videoId) => {
    if (selected.length > 0) {
      // 체크박스에 선택된 항목이 있으면 다중 삭제 실행
      gcpDeleteMultiple();
    } else {
      // 체크박스에 선택된 항목이 없으면 개별 삭제 실행
      if (window.confirm("이 비디오를 삭제하시겠습니까?")) {
        gcpDelete(videoId);
      }
    }
  };


/*이미지 로딩 함수*/
  const preloadImages = (videos) => {
    videos.forEach(video => {
      const img = new Image();
      img.src = video.thumbnailUrl; // 이미지 경로 설정
      img.onload = () => {
        setLoadedImages(prev => new Set(prev).add(video.videoId)); // 로딩 완료된 이미지 ID 추가
      };
      img.onerror = () => {
        setLoadedImages(prev => new Set(prev).add(video.videoId)); // 에러가 나도 로딩 완료로 간주
      };
    });
  };

  useEffect(() => {
    if (videos.length > 0) {
      preloadImages(videos); // 비디오 목록의 이미지를 동시에 로딩
    }
  }, [videos]);

/* elastic서치 삭제 로직*/
async function deleteSetting(videoId) {
  try {
    const response = await fetch(`${backend_url}/api/v1/setting/delete/${videoId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`서버 에러: ${response.status}`);
    }

    const result = await response.json();
    console.log('삭제 성공:', result);
    return result;
  } catch (error) {
    console.error('삭제 실패:', error);
    throw error;
  }
}
/**/ 

  if (!video) {
    return null;
  }

const videoRow = (
    <tr
        key={video.videoId}
        style={{
          backgroundColor: selected.includes(video.videoId) ? "gray" : "white", // 선택 여부에 따라 배경색 설정
        }}
      >
        <td>
        <input type="checkbox" checked={selected.includes(video.videoId)} onChange={(e) => checkHandler(video.videoId, e.target.checked)}  style={{    transform: "scale(4)", }}/>
        </td>
        <td>
          <label
          style={{cursor:"pointer"}}
            onClick={() => {
              if (video.isTemp || !video.isPublic) {
                isSetEditing(true);
                setSelectedVideo(video);
              } else {
                navigate(`/studio/channel/video/${video.videoId}/edit`);
              }
            }}
          >
            {!loadedImages.has(video.videoId) ? (
              <img
    
                alt="로딩중"
              />
            ) : (
              <img src={loadedImages.has(video.videoId) ? video.thumbnailUrl : "https://storage.googleapis.com/examplellll/45fa4db7-48e3-4606-8dab-02c819e796d6.png"} alt="Video" style={{ 
                width: "170px", height: "90px" , borderRadius:"6px"}} />
            )}
            <span>편집 </span>
          </label>
        </td>
        <td>{video.title}</td>
        <td>
          {video.isTemp === null || video.isTemp
            ? "초안"
            : video.isPublic
            ? "공개"
            : "비공개"}
        </td>
        <td>{video.views ?? 0}</td>
        <td>{video.likeCounts ?? 0}</td>
        <td>{formatDate(video.regDate)}</td>
        <td>
          <button
            onClick={() => handleDelete(video.videoId)}
            style={{ backgroundColor: "black", color: "white", border: "none", cursor: "pointer" }}
          >
            <FontAwesomeIcon icon={faX} />
          </button>
        </td>
      </tr>
)





// uploadingVideos는 여러개일 수 있으니 map 돌려서 렌더
  const uploadingRows = uploadingVideos.map((uploadingVideo) => (
    <tr key={uploadingVideo.tempId} style={{ backgroundColor: "lightgray" }}>
      <td>
        <input type="checkbox" disabled />
      </td>
      <td>
        <img
          src={uploadingVideo.thumbnail}
          alt={uploadingVideo.filename}
          style={{ width: "170px", height: "90px", borderRadius: "6px", opacity: 0.5 }}
        />
        <span>업로드 중...</span>
      </td>
      <td>{uploadingVideo.filename}</td>
      <td>업로드 중</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>{/* 삭제/취소 버튼 넣을 수도 있음 */}</td>
    </tr>
  ));





   return (
  <>
    {videoRow}

  </>
);
};

export default VideoList;