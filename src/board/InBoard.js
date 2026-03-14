import React from 'react'
import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Header from '../layouts/Header';

function InBoard() {
  const location = useLocation();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [videoPicture, setVideoPicture] = useState('');

  
useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    
    const titleParam = queryParams.get('title') || '';
    const descriptionParam = queryParams.get('description') || '';
    const videoPictureParam = queryParams.get('videoPicture') || '';
    const videoUrlParam = queryParams.get('videoUrl') || '';

    setTitle(titleParam);
    setDescription(descriptionParam);
    setVideoPicture(videoPictureParam);
    setVideoUrl(videoUrlParam);

  }, [location.search]);

  return (
    <div>
      <Header />
      <h1>InBoard</h1>
      <h2>제목: {title}</h2>
      <p>설명: {description}</p>

      {/* videoUrl이 없으면 video 태그 렌더링 안 함 */}
      {videoUrl ? (
        <video src={videoUrl} poster={videoPicture || undefined} controls />
      ) : (
        <p>동영상이 없습니다.</p>
      )}
    </div>
  );
}

export default InBoard;