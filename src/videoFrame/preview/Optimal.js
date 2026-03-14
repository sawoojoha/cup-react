import React, { useEffect } from 'react';
import videojs from 'video.js';
import 'video.js/dist/video-js.css';
import 'videojs-sprite-thumbnails'; // videojs-sprite-thumbnails 플러그인 불러오기


const Optimal = () => {
  useEffect(() => {
    // video.js 초기화
    const player = videojs('videojs-sprite-thumbnails-player');

    // sprite 썸네일 설정
    player.spriteThumbnails({
      interval: 1,  // 썸네일 간격 (초)
      url: 'https://storage.googleapis.com/loolililiilli/ilovesex.png',  // 스프라이트 이미지 URL
      width: 160,   // 썸네일의 너비
      height: 90,   // 썸네일의 높이
      columns: 5,  // 썸네일의 가로 컬럼 수 설정
      rows:5
    });

    // 컴포넌트 언마운트 시 player 정리
    return () => {
      if (player) {
        player.dispose();
      }
    };
  }, []);

  return (
    <div>
      <video
        id="videojs-sprite-thumbnails-player"
        className="video-js vjs-default-skin"
        controls
        data-setup='{"aspectRatio":"12:5"}'
      >
        <source src="//vjs.zencdn.net/v/oceans.mp4" type="video/mp4" />
        <source src="//vjs.zencdn.net/v/oceans.webm" type="video/webm" />
      </video>
    </div>
  );
};

export default Optimal;