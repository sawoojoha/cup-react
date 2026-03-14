import React, { useRef, useEffect } from "react";
import videojs from "video.js";
import "video.js/dist/video-js.css";

const VideoPlayer = ({ videoUrl }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const player = videojs(videoRef.current, {
      sources: [{
        src: videoUrl,
        type: 'video/mp4', // MP4 파일로 설정
      }],
      controls: true, // 비디오 컨트롤러 활성화
      autoplay: true, // 자동 재생
    });

    return () => {
      if (player) {
        player.dispose(); // 컴포넌트가 unmount될 때 player를 정리
      }
    };
  }, [videoUrl]);

  return (
    <video
      ref={videoRef}
      className="video-js vjs-default-skin"
      controls // 비디오 컨트롤러 표시
    />
  );
};

export default VideoPlayer;