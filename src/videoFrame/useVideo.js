import { useRef, useEffect } from "react";
import videojs from "video.js";
import "video.js/dist/video-js.css";

const DEFAULT_OPTIONS = {};

/**
 * video js 사용을 위한 커스텀 훅
 * @param  {Object} params
 *         options: video js options
 *         plugins: string array for video js plugins,
 *         videoTarget: video js DOM Element
 * @returns {Object} { player: videojs player, playerReset: function }
 */
const useVideo = ({ options, videoTarget, plugins = [] }) => {
  const playerRef = useRef(null);

  const initializeVideo = () => {
    if (videoTarget === null) return;

    const videoElement = document.createElement("video-js");
    videoElement.classList.add("vjs-fill");
    videoTarget.appendChild(videoElement);

    const player = (playerRef.current = videojs(
      videoElement,
      { ...DEFAULT_OPTIONS, ...options },
      () => {
        console.log("플레이어 인스턴스 생성..");
        plugins.forEach((plugin) => {
          if (player.hasOwnProperty(plugin)) {
            player[plugin]();
          } else {
            videojs.log.warn(`${plugin} plugin not found`);
          }
        });
      }
    ));
  };

  const playerCleanUp = (cb) => {
    const player = playerRef.current;
    if (player && !player.isDisposed()) {
      player.dispose();
      playerRef.current = null;
      if (cb) cb();
    }
  };

  const playerReset = () => {
    playerCleanUp();
    initializeVideo();
  };

  useEffect(() => {
    // 초기 video.js initialize
    if (!playerRef.current) {
      initializeVideo();
    }
  }, [options, videoTarget]);

  useEffect(() => {
    // player clean up
    return () => {
      playerCleanUp();
    };
  }, [playerRef]);

  return {
    player: playerRef.current, // videojs 플레이어 인스턴스를 반환
    playerReset, // playerReset 함수 반환
  };
};

export default useVideo;