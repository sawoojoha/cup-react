import React, { useEffect, useState, useRef } from 'react';
import Watchheader from '../layouts/Watchheader';
import { useSearchParams } from 'react-router-dom';
import { userState } from '../recoil/user';
import { useRecoilState } from 'recoil';
import VideoPlayer from '../videoFrame/VideoPlayer';
import videojs from 'video.js';
import 'video.js/dist/video-js.css'; // 비디오js 기본 스타일
import 'videojs-sprite-thumbnails'; // videojs-sprite-thumbnails 플러그인 불러오기
import { backend_url } from '../utils';



const Totest = () => {
    const [video, setVideo] = useState(null);
    const [params] = useSearchParams();
    const videoId = params.get("videoId");
    const [user] = useRecoilState(userState);
    const [videoFileName, setVideoFileName] = useState(null);
    const [videoSrc, setVideoSrc] = useState(null);
    const [loadingMetadata, setLoadingMetadata] = useState(true);
    const [spriteImage, setSpriteImage] = useState(null);
    const videoRef = useRef(null);
    // 비디오 메타데이터 가져오기
    useEffect(() => {
        const fetchVideoMetadata = async () => {
            setLoadingMetadata(true);
            try {
                const response = await fetch(`${backend_url}/api/v1/video/${videoId}`);
                if (!response.ok) {
                    throw new Error(`Failed to fetch video metadata: ${response.status}`);
                }
                const video = await response.json();
                setVideo(video);
                setSpriteImage(video.spriteUrl);
                const fileName = video.alpha;
                if (!fileName) {
                    throw new Error("Video file name is missing");
                }
                setVideoFileName(fileName);
                console.log(`Video File Name: ${fileName}`);
            } catch (error) {
                console.error("Error fetching video metadata:", error);
            } finally {
                setLoadingMetadata(false);
            }
        };

        if (videoId) fetchVideoMetadata();
    }, [videoId]);

    // 비디오 스트리밍 데이터 가져오기
   useEffect(() => {
    if (!videoFileName || loadingMetadata) return;

    const fetchVideo = async () => {
        try {
            const videoUrl = `${backend_url}/api/v1/video/stream/${videoFileName}`;
            const response = await fetch(videoUrl, {
                method: 'GET',
                headers: {
                    'Range': 'bytes=0-', // 원하는 범위로 설정
                },
            });

            if (!response.ok) {
                throw new Error(`Failed to fetch video stream: ${response.status}`);
            }

            const videoBlob = await response.blob();
            const blobUrl = URL.createObjectURL(videoBlob);
            setVideoSrc(blobUrl);
               // 비디오 요소에 소스 설정
        if (videoRef.current) {
            videoRef.current.load(); // 비디오 재로드
        }
            console.log("Video URL generated:", blobUrl);
        } catch (error) {
            console.error("Error fetching video stream:", error);
        }
    };

    fetchVideo();
}, [videoFileName, loadingMetadata]);

    // video.js 초기화 및 스프라이트 설정
    useEffect(() => {
        if (!spriteImage || !videoSrc) return;

        const playerElement = document.getElementById('videojs-sprite-thumbnails-player');
        if (!playerElement) {
            console.error("Player element not found!");
            return;
        }

        const player = videojs(playerElement, {
            controls: true,
            preload: 'auto',
        });

        player.spriteThumbnails({
            interval: 1, // 썸네일 간격 (초)
            url: spriteImage, // 스프라이트 이미지 URL
            width: 160, // 썸네일 너비
            height: 90, // 썸네일 높이
            columns: 20, // 썸네일 가로 컬럼 수
        });

        return () => {
            if (player) {
                player.dispose();
            }
        };
    }, [spriteImage, videoSrc]);

    return (
        <div className="videoContainer">
            <Watchheader />
            {videoSrc ? (
                <video
                    id="videojs-sprite-thumbnails-player"
                    className="video-js vjs-default-skin"
                    controls
                    data-setup='{"aspectRatio":"12:5"}'
                    width="640"
                    height="360"
                    ref={videoRef}
                >
                    <source src={videoSrc} type="video/mp4" />
                    <source src={videoSrc} type="video/webm" />
                </video>
            ) : (
                <p>Loading video...</p>
            )}
        </div>
    );
};

export default Totest;