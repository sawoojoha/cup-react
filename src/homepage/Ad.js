import { useRef, useEffect } from "react";
import videojs from "video.js";

function Ad({ url }) {
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const adContainerRef = useRef(null);
  const adsLoaderRef = useRef(null);
  const adsManagerRef = useRef(null);

  useEffect(() => {
    if (!videoRef.current || !url) return;

    // Video.js 초기화
    playerRef.current = videojs(videoRef.current, {
      controls: true,
      autoplay: false,
      preload: "auto",
      fluid: false,
      height: 700,
      sources: [{ src: url, type: "video/mp4" }],
    });

    const player = playerRef.current;

    // IMA 광고 초기화
    const adDisplayContainer = new window.google.ima.AdDisplayContainer(
      adContainerRef.current,
      videoRef.current
    );
    videoRef.current.muted = true;
    adDisplayContainer.initialize();

    const adsLoader = new window.google.ima.AdsLoader(adDisplayContainer);
    adsLoaderRef.current = adsLoader;

    // 광고 로드 이벤트
    adsLoader.addEventListener(
      window.google.ima.AdsManagerLoadedEvent.Type.ADS_MANAGER_LOADED,
      (event) => {
        const adsManager = event.getAdsManager(videoRef.current);
        adsManagerRef.current = adsManager;

        // 광고 시작 시
        adsManager.addEventListener(
          window.google.ima.AdEvent.Type.CONTENT_PAUSE_REQUESTED,
          () => {
            player.pause();
            adContainerRef.current.style.zIndex = 2;
          }
        );

        // 광고 종료 후
        adsManager.addEventListener(
          window.google.ima.AdEvent.Type.CONTENT_RESUME_REQUESTED,
          () => {
            videoRef.current.muted = false;
            player.play().catch(() => {});
            adContainerRef.current.style.zIndex = 0;
          }
        );

        // 🔹 광고 시작 시 광고 video에 스타일 적용
        adsManager.addEventListener(
          window.google.ima.AdEvent.Type.STARTED,
          () => {
            const adVideo = adContainerRef.current.querySelector("video");
            if (adVideo) {
              adVideo.style.objectFit = "cover";
              adVideo.style.width = "100%";
              adVideo.style.height = "100%";
            }
          }
        );

        try {
          const containerWidth = adContainerRef.current.offsetWidth;
          const containerHeight = adContainerRef.current.offsetHeight;
          adsManager.init(
            containerWidth,
            containerHeight,
            window.google.ima.ViewMode.NORMAL
          );
          adsManager.start();
        } catch (e) {
          console.error("AdsManager start error:", e);
          videoRef.current.muted = false;
          player.play();
        }
      }
    );

    // 광고 오류 처리
    adsLoader.addEventListener(
      window.google.ima.AdErrorEvent.Type.AD_ERROR,
      (adErrorEvent) => {
        console.error("광고 오류:", adErrorEvent.getError());
        if (adsManagerRef.current) adsManagerRef.current.destroy();
        videoRef.current.muted = false;
        player.play();
        adContainerRef.current.style.zIndex = 0;
      }
    );

    // 광고 요청
    const adsRequest = new window.google.ima.AdsRequest();
    adsRequest.adTagUrl =
      "https://pubads.g.doubleclick.net/gampad/ads?iu=/21775744923/external/single_preroll_skippable&sz=640x480&ciu_szs=300x250%2C728x90&gdfp_req=1&output=vast&unviewed_position_start=1&env=vp&correlator=";

    adsRequest.linearAdSlotWidth = adContainerRef.current.offsetWidth;
    adsRequest.linearAdSlotHeight = adContainerRef.current.offsetHeight;
    adsRequest.nonLinearAdSlotWidth = adContainerRef.current.offsetWidth;
    adsRequest.nonLinearAdSlotHeight = 150;

    adsLoader.requestAds(adsRequest);

    return () => {
      if (playerRef.current) {
        playerRef.current.dispose();
        playerRef.current = null;
      }
    };
  }, [url]);

  return (
    <div style={{ position: "relative", width: "80%", height: "700px" }}>
      <div data-vjs-player>
        <video
          ref={videoRef}
          className="video-js"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            zIndex: 1,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* 광고 컨테이너 */}
      <div
        ref={adContainerRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 10, // Video.js보다 위로
          pointerEvents: "auto", // 클릭 이벤트 허용
        }}
      />

      {/* IMA SDK */}
      <script src="https://imasdk.googleapis.com/js/sdkloader/ima3.js"></script>
    </div>
  );
}

export default Ad;
