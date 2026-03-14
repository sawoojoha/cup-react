import React, { useEffect, useState } from 'react';
import Editheader from '../layouts/Editheader';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { backend_url } from '../utils';
import HeaderDetail from '../layouts/HeaderDetail';

const VideoEditor = () => {
  const params = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [title, setTitle] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState([]);  // 태그를 배열로 관리
  const [newTag, setNewTag] = useState("");  // 새로 추가할 태그 입력 값


  const videoId = data?.videoId
  console.log(data)
  useEffect(() => { getDate() }, []);
  
  const getDate = async () => {
    try {
         const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기
      const response = await fetch(`${backend_url}/api/v1/video/${params.id}`, {
        method: "GET",
          headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      setData(data);
      setTitle(data.title || ''); // title 상태 초기화
      setDescription(data.description || ''); // description 상태 초기화
      const tagArray = data.tag ? data.tag.split(",").map(tag => tag.trim()) : [];
      setTags(tagArray); // 태그 상태 저장
    } catch (error) {
      console.error('비디오 정보를 가져오는 중 오류 발생:', error);
    }
  }
  const saveVideo = async () => {
    try {
         const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기
      // 서버에 비디오 객체를 POST 요청으로 전송
      const response = await fetch(`${backend_url}/api/v1/setting/save`, {
        method: 'POST',
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: JSON.stringify(data), // video props를 그대로 전송
      });

      if (response.ok) {
        const res = await response.text();
        console.log(res)
      } else {
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const patchData = async () => {
    try {
           const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기
      await fetch(`${backend_url}/api/v1/video/${data.videoId}`, {
        body: JSON.stringify({ title, description ,isPublic:isPublic}), // 수정된 데이터 전송
            headers: token ? { Authorization: `Bearer ${token}` } : {},
        method: "PATCH"
      });
      navigate(`/studio/channel/${data.userid}`);
    } catch (error) {
      console.error('비디오 정보를 업데이트하는 중 오류 발생:', error);
    }
  }


   // 태그 입력을 처리하는 함수
   const handleTagInputChange = (e) => {
    setNewTag(e.target.value);  // 입력한 태그를 상태에 저장
  };

  // 태그를 추가하는 함수
  const addTag = async () => {
    if (!newTag || tags.includes(newTag)) {
      // 태그가 비어 있거나 이미 있는 태그일 경우 추가하지 않음
      return;
    }

    try {
      // 새 태그를 기존 태그 배열에 추가
      const updatedTags = [...tags, newTag];
      setTags(updatedTags);  // 상태 갱신

      // 서버로 태그 배열을 전송
         const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기
      const response = await fetch(`${backend_url}/api/v1/video/addTag`, {
        
        method: "POST",
           headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: JSON.stringify({ tag: updatedTags, videoId }),
      });

      if (!response.ok) {
        throw new Error('서버 응답 오류');
      }

      // 서버 응답 처리 (성공 시 메시지 로그 등)
      const responseData = await response.json();
      console.log('태그 추가 성공:', responseData);

      setNewTag("");  // 입력 필드 비우기

    } catch (error) {
      console.error('태그 추가 오류:', error);
    }
  };
  if (!data) {
    return null;
  }

  return (
    <div>
           <div className='header' spellCheck="false">
      <HeaderDetail />
      </div>
      <button onClick={() => navigate(-1)}>뒤로 가기</button>
      <label className='EditorBox'>
        <div className='titleEdit'>
 
          <p>제목(필수 항목)</p>
          <input type='text' className='titleMake' autoFocus maxLength={30} spellCheck={false} value={title} onChange={(e) => { setTitle(e.target.value) }} />
        </div>
      </label>
      <video src={data.videoUrl} className='exVideo' poster={data.thumbnailUrl} controls />
      <label>
        <div className='desEdit'>
          <p>설명</p>
          <textarea className='desMake' spellCheck={false} placeholder="placeholder" value={description} onChange={(e) => { setDescription(e.target.value) }} />
        </div>
      </label>
      <label className='choose'> <input type="radio" id="chk" name="name1" checked={isPublic} value={isPublic} onChange={(e) => { setIsPublic(true) }} /> <i className="circle"></i><span>공개</span> </label>
      <label className='choose'> <input type="radio" id="chk" name="name1" checked={!isPublic} value={!isPublic} onChange={(e) => { setIsPublic(false) }} /> <i className="circle"></i><span>비공개</span> </label>
      <input type='text'  autoFocus maxLength={30} spellCheck={false}     value={newTag}     onChange={handleTagInputChange}/>
      <input type='submit'  onClick={()=>{addTag(); saveVideo(); }}></input>
      <p>{data.tag}</p>
      <div>
        {tags.map((tag, index) => (
          <Link  to={`/search/tag/${tag}`} key={index} style={{marginRight:"50px"}} >
            #{tag}
          </Link>
        ))}
      </div>
<label className='submitEditBtn' onClick={() => { patchData(); saveVideo(); }}>저장</label>


    </div>
  );
};

export default VideoEditor;
