import React, { useState, useEffect, useRef } from 'react';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import { isEditingState, modalActivceState } from '../recoil/channel';
import { userState } from '../recoil/user';
import { useNavigate } from 'react-router-dom';
import { backend_url } from '../utils';

const Videoedit = ({ selectedVideo, setVideos }) => {
  const user = useRecoilValue(userState);
  const [isEditing, isSetEditing] = useRecoilState(isEditingState)
  const [title, setTitle] = useState(selectedVideo.title);
  const [description, setDescription] = useState(selectedVideo.description);
  const [isPublic, setIsPublic] = useState(selectedVideo?.isPublic);
  const [thumbnailUrl, setThumbnailUrl] = useState(selectedVideo.thumbnailUrl);
  const [showControls, setShowControls] = useState(false);
  const [active, setActive] = useRecoilState(modalActivceState)
  const containerRef = useRef(null);

     useEffect(() => {
     function handleClickOutside(event) {
       if (containerRef.current && !containerRef.current.contains(event.target)) {
           isSetEditing(false)
       }
     }
   
     document.addEventListener("mousedown", handleClickOutside);
   
     return () => {
       document.removeEventListener("mousedown", handleClickOutside);
     };
   }, []);


  if (!selectedVideo) {
    return null;
  }






//엘라스틱 서치 업데이트g
    const update = async (giveThumbnail,giveTitle,giveViews) => {

      if (giveThumbnail && giveTitle) {  // ⬅ 둘 다 있을 때만 실행!
        try {
             const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기
          const response = await fetch(`${backend_url}/api/v1/setting/update`, {
            method: "PATCH",
           headers: { Authorization: `Bearer ${token}` },
            body: JSON.stringify({
              id: selectedVideo.videoId,
              thumbnailUrl: giveThumbnail,
              title: giveTitle,
              views:giveViews
            }),
          });
    
          const result = await response.json();
          console.log("Server response:", result);
    
          if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
          }
        } catch (error) {
          console.error("Update request failed:", error);
        }
      } else {
        console.warn("❌ Skipping update: Missing data (giveThumbnail or giveTitle is undefined)");
      }
    };



//console.log(selectedVideo)
const Edit = async () => {


  try {
    // 1) PATCH (영상 수정)
       const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기
    const patchRes = await fetch(
      `${backend_url}/api/v1/video/${selectedVideo.videoId}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          title,
          description,
          isTemp: selectedVideo.isTemp,
        }),
      }
    );

    // ✅ 만료/무효
    if (patchRes.status === 401) {
      localStorage.removeItem("accessToken");
      // setUser(null);
      // navigate("/login");
      return;
    }

    // ✅ 기타 실패
    if (!patchRes.ok) {
      const msg = await patchRes.text().catch(() => "");
      console.log("PATCH 실패:", patchRes.status, msg);
      return;
    }

    // 2) GET (목록 재조회)
    const listRes = await fetch(
      `${backend_url}/api/v1/video?userId=${user.userId}`,
      {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      }
    );

    if (listRes.status === 401) {
      localStorage.removeItem("accessToken");
      // setUser(null);
      // navigate("/login");
      return;
    }

    if (!listRes.ok) {
      const msg = await listRes.text().catch(() => "");
      console.log("목록 조회 실패:", listRes.status, msg);
      return;
    }

    // ✅ 204/빈 바디 방어
    if (listRes.status === 204) {
      setVideos([]);
      console.warn("❌ Skipping update: newData is empty (204)");
      return;
    }

    const newData = await listRes.json();
    setVideos(newData);

    // 3) 첫 번째 요소 안전하게 뽑아서 update 호출
    const videoData = Array.isArray(newData) ? newData[0] : null;

    if (videoData) {
      console.log("✅ Extracted thumbnailUrl:", videoData.thumbnailUrl);
      console.log("✅ Extracted title:", videoData.title);
      update(videoData.thumbnailUrl, videoData.title, videoData.views);
    } else {
      console.warn("❌ Skipping update: newData is empty or invalid");
    }
  } catch (e) {
    console.error("Edit 오류:", e);
  }
};







const lastEdit = async () => {
    const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기
  await fetch(`${backend_url}/api/v1/video/${selectedVideo.videoId}`, {
    body: JSON.stringify({ title, description, isPublic, isTemp: false }),
   headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
    method: "PATCH"
  });

  const data = await fetch(`${backend_url}/api/v1/video?userId=${user.userId}`);
  const newData = await data.json();
  setVideos(newData);
  update(newData.thumbnailUrl, newData.title,newData.views);
};


const patchImage = async (e) => {
  try {
     const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기
    const formData = new FormData();
    formData.append("thumbnailFile", e.target.files[0]);

    await fetch(`${backend_url}/api/v1/video/${selectedVideo.videoId}/newThumbnail`, {
      body: formData,
      method: "PATCH",
      headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
    });

    // 썸네일 업데이트 후 선택된 비디오 정보 다시 가져오기
    const response = await fetch(`/api/v1/video/${selectedVideo.videoId}`);
    const updatedVideo = await response.json();
    console.log(updatedVideo); // 선택된 비디오 정보 업데이트
    setThumbnailUrl(updatedVideo.thumbnailUrl);
     update(updatedVideo.thumbnailUrl, updatedVideo.title,updatedVideo.views);
    // 나머지 작업 수행...
  } catch (error) {
    console.error('비디오 썸네일을 업데이트하는 중 오류 발생:', error);
  }
};
const handleVideoClick = () => {
  setShowControls(true); // 클릭 시 controls 활성화
};

  return (
   <>
    {isEditing && (
      <div id="modal-wrap" ref={containerRef}>
        <div id="modal-box">
          <div style={{ height: "900px" }}>
            <div className='modalTop'>
              <span>편집</span>
              <label className='myButton' onClick={() => { setActive(false); isSetEditing(false); Edit() }}>X</label>
            </div>

            <div className='editModal'>
              <label>
                <div className='titleEdit'>
                  <p>제목(필수 항목)</p>
                  <input
                    type='text'
                    className='titleMake'
                    autoFocus
                    maxLength={100}
                    spellCheck={false}
                    defaultValue={selectedVideo.title}
                    onChange={(e) => setTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        const textarea = document.querySelector('.desMake');
                        textarea.focus();
                      }
                    }}
                  />
                </div>
              </label>

              <video
                src={selectedVideo.videoUrl}
                className='exVideo'
                poster={thumbnailUrl}
                controls={showControls}
                onClick={handleVideoClick}
              />

              <label>
                <div className='desEdit'>
                  <p>설명</p>
                  <p>{selectedVideo.duration}</p>
                  <textarea
                    className='desMake'
                    onChange={(e) => setDescription(e.target.value)}
                    defaultValue={selectedVideo.description}
                    spellCheck={false}
                    onKeyDown={(e) => {
                      if (e.key === 'Backspace' && e.target.value === '') {
                        e.preventDefault();
                        const input = document.querySelector('.titleMake');
                        input.focus();
                      }
                    }}
                  />
                </div>
              </label>

              <span className='radioBox'>
                <label className='choose'>
                  <input
                    type="radio"
                    id="chk"
                    name="name1"
                    checked={isPublic}
                    value={isPublic}
                    onChange={() => setIsPublic(true)}
                  />
                  <i className="circle"></i>
                  <span>공개</span>
                </label>
                <label className='choose'>
                  <input
                    type="radio"
                    id="chk"
                    name="name1"
                    checked={!isPublic}
                    value={!isPublic}
                    onChange={() => setIsPublic(false)}
                  />
                  <i className="circle"></i>
                  <span>비공개</span>
                </label>
              </span>

              <label className='thumbChange'>
                썸네일
                <label htmlFor='thumb' className='thumbBtn'>클릭</label>
                <input type='file' id='thumb' onChange={patchImage} accept="image/*" />
              </label>

              <label
                className='submitEditBtn'
                onClick={() => {
                  if (!title.trim()) {
                    alert("제목을 입력하세요.");
                    return;
                  }
                  Edit();
                  isSetEditing(false);
                  setActive(false);
                  lastEdit();
                }}
              >
                저장
              </label>
            </div>
          </div>
        </div>

        {/* 배경 클릭 시 모달 닫기 */}
        <label id="modal-bg" onClick={() => { setActive(false); isSetEditing(false); Edit() }} />
      </div>
    )}
  </>
  );
};

export default Videoedit;
