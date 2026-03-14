import React from 'react';
import Layout from '../layouts/Layout';
import VideoList from './VideoList';
import Button from './Button';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import { userState } from '../recoil/user';
import { useEffect } from 'react';
import {  modalActivceState, selectedVideoState, uploadingVideosState } from '../recoil/channel';
import { useState } from 'react';
import { backend_url } from '../utils';
import { boardOrVideoState, boardState } from '../recoil/video';
import BoardList from './BoardList';
import { useNavigate } from 'react-router-dom';


const Channel = () => {
  const [loading, setLoading] = useState(true)
  const setActive = useSetRecoilState(modalActivceState)
  const [videos, setVideos] = useState(null);
  const [boards, setBoards] = useState([]);
  const [selectedVideo,setSelectedVideo ] = useRecoilState(selectedVideoState);
  const user = useRecoilValue(userState)
  console.log(selectedVideo)
  const seeBoard = useRecoilValue(boardOrVideoState)
  const [selected, setSelected] = useState([]);
  const [uploadingVideos, setUploadingVideos] = useRecoilState(uploadingVideosState);

  const navigate = useNavigate();

  const [channel, setChannel] = useState(null);
  const [error, setError] = useState(null);



useEffect(() => {
  const getGet = async () => {
      const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기
    try {
      const res = await fetch(`${backend_url}/api/v1/video?userId=${user?.userId}`, {
        redirect: "manual",
          headers: { Authorization: `Bearer ${token}` },
      });

      // 401이면 여기서 종료 (토큰 만료)
      if (res.status === 401) {
        console.log("토큰 만료");
        // 여기서 로그아웃 처리(토큰 삭제 + recoil user 삭제 + navigate)
        return;
      }

      if (!res.ok) {
        const msg = await res.text(); // 에러 메시지라도 읽기
        console.log("FAILED:", res.status, msg);
        setError(`에러: ${res.status}`);
        setLoading(false);
        return;
      }

      // ✅ 204(빈 바디)면 json 파싱 금지
      if (res.status === 204) {
        setVideos([]);
        setLoading(false);
        return;
      }

      // ✅ 바디가 비어있을 수도 있으니 text로 받아서 파싱
      const text = await res.text();
      if (!text) {
        setVideos([]);
        setLoading(false);
        return;
      }

      const data = JSON.parse(text);
      setVideos(data);
      setLoading(false);

    } catch (e) {
      console.error(e);
      setError("네트워크 오류");
      setLoading(false);
    }
  };

  if (user?.userId) getGet(); // ✅ userId 있을 때만 호출
}, [user?.userId]);





  useEffect(()=>{
    const getBoards = async () => {
      const getUser = await fetch(`${backend_url}/api/v1/board/see?userId=${user.userId}`, {
        redirect: "manual"
      });
      const data = await getUser.json(); // 응답 본문을 JSON으로 변환
      setBoards(data);
      setLoading(false);
      console.log(data)
    }
   getBoards()
  }, []);
console.log(boards)





useEffect(() => {
  if (!uploadingVideos.length || !videos?.length) return;

  const filtered = uploadingVideos.filter(up => {
    return !videos.some(v => {
      const videoTime = new Date(v.regDate).getTime();
      const timeDiff = Math.abs(videoTime - up.uploadStartTime);
      return v.filename === up.filename && timeDiff < 10000; // 10초 이내
    });
  });

  setUploadingVideos(filtered);
}, [videos]); // <- videos가 바뀔 때마다 검사






//비디오에서 썸네일 추출(프론트엔드)
async function generateVideoThumbnail(file) {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.src = URL.createObjectURL(file);
    video.crossOrigin = "anonymous";
    video.muted = true;
    video.currentTime = 1;

    video.addEventListener("loadeddata", () => {
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          resolve(url);
        } else {
          reject("썸네일 생성 실패");
        }
      }, "image/png");
    });

    video.onerror = () => reject("비디오 로드 실패");
  });
}





async function videoUpload(e){

  e.preventDefault();
  setActive(false)
    const files = Array.from(e.target.files);
  const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기
     // 미리 썸네일 + 파일 이름 준비
const previews = await Promise.all(
  files.map(async (file, index) => {
    const thumbnail = await generateVideoThumbnail(file);
    return {
      tempId: `uploading-${Date.now()}-${index}`,
      filename: file.name,
      isUploading: true,
      thumbnail,
      uploadStartTime: Date.now(), // 🟡 업로드 시작 시간 기록
    };
  })
);
setUploadingVideos(prev => [...prev, ...previews]);






  const formData = new FormData();
  Object.keys(e.target.files).map((key)=>
    formData.append("files", e.target.files[key]))





  try{
  const response = await fetch(`${backend_url}/api/v1/video?userId=${user.userId}`,
  {method:"POST",  // ✅ Authorization 헤더 추가
        headers: token
          ? { Authorization: `Bearer ${token}` }
          : {},body: formData, // FormData 객체를 body로 전달
  })
  e.target.value = ""
  const data = await response.json();
  console.log(data); // 서버에서 반환한 데이터 로깅
  setVideos(data)
     // 업로드 중 UI 제거
    setUploadingVideos([]);
  }catch(e){
  console.log("이상함")
  }}




   // 체크박스 상태 변경 함수
   const checkHandler = (videoId, isChecked) => {
    if (isChecked) {
      setSelected((prev) => [...prev, videoId]);
    } else {
      setSelected((prev) => prev.filter((id) => id !== videoId));
    }
  };





    return (
      <Layout>
        <div className='god' >
    
         {loading ? <div>loading</div> :  <Button setVideos={setVideos} selectedVideo={selectedVideo} /> }
        {/* 테이블 렌더링 */}
        {!loading && videos && (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ position: "sticky", top: 0, backgroundColor: "white", zIndex: 30 }}>
            <tr>
              <th>선택</th>
              <th>미리보기</th>
              <th>제목</th>
              <th>공개 상태</th>
              <th>조회수</th>
              <th>좋아요</th>
              <th>등록 날짜</th>
              <th>삭제</th>
            </tr>
          </thead>
       <tbody>
  {!seeBoard ? (
    <>
      {/* uploadingVideos가 있을 경우 한 번만 렌더링 */}
      {uploadingVideos.map((uploadingVideo) => (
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
          <td>{/* 삭제/취소 버튼 가능 */}</td>
        </tr>
      ))}

      {/* 업로드 완료된 videos 목록 */}
      {videos.map((video) => (
        <VideoList
          key={video.videoId}
          video={video}
          selected={selected}
          setSelected={setSelected}
          checkHandler={checkHandler}
          setSelectedVideo={setSelectedVideo}
          uploadingVideos={uploadingVideos}
        />
      ))}
    </>
  ) : (
    <>
      {/* boards 목록 렌더링 */}
      {boards.map((board) => (
        <BoardList
          key={board.boardId}
          board={board}
        />
      ))}
    </>
  )}
</tbody>

        </table>
      )}

       <input type='file' id='modalUpload' style={{display:'none'}} accept="video/*" multiple onChange={videoUpload} />
        </div>  

      </Layout>

    );
};
export default Channel;