import React from 'react'
import Header from '../layouts/Header'
import { userState } from '../recoil/user';
import { useRecoilValue } from 'recoil';
import { useEffect } from 'react';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import GetProfile from './GetProfile';
import { backend_url } from '../utils';

function UserProfile() {

    const [videos, setVideos] = useState([]);
    const { id } = useParams(); // URL에서 id 추출


useEffect(()=>{
  const getGet = async () => {
    const getUser = await fetch(`${backend_url}/api/v1/video?userId=${id}`, {
      redirect: "manual"
    });
    const data = await getUser.json(); // 응답 본문을 JSON으로 변환
    setVideos(data);
    console.log(data)
  }
  getGet();
},[] );




  return (
    <div>
        <Header />
        <GetProfile />
    </div>
  )
}

export default UserProfile