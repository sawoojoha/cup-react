import React, { useState } from "react";
import axios from "axios";
import { backend_url } from "../utils";

function SpriteImage() {
    const [video, setVideo] = useState(null);  // 비디오 파일 상태
    const [status, setStatus] = useState('');   // 상태 메시지
    const [spriteImageUrl, setSpriteImageUrl] = useState(''); // 스프라이트 이미지 URL

    // 비디오 파일이 선택되었을 때 처리
    const handleVideoChange = (e) => {
        const file = e.target.files[0]; // 첫 번째 파일을 선택
        if (file) {
            setVideo(file); // video 상태 업데이트
            setStatus('');  // 상태 초기화
        }
    };

    // 업로드 버튼 클릭 시 실행
    const handleUpload = async () => {
        if (!video) {
            setStatus("Please select a video.");
            return;
        }

        const formData = new FormData();
        formData.append('video', video);
        formData.append('fps', 1); // FPS 설정
        formData.append('width', 160); // 썸네일 너비
        formData.append('height', 90); // 썸네일 높이
        formData.append('rows', 5); // 행 수
        formData.append('cols', 5); // 열 수

        try {
            // 서버로 비디오 업로드 요청 보내기
            const response = await axios.post(`${backend_url}/api/v1/setting/upload`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            // 서버로부터 응답 받은 데이터 처리
            setStatus(response.data); // 생성된 이미지 URL 또는 성공 메시지 저장
            const imageUrl = response.data.split('URL: ')[1]; // URL을 분리하여 저장
            setSpriteImageUrl(imageUrl);

        } catch (error) {
            setStatus("Failed to upload video: " + error.message);
        }
    };

    return (
        <div>
            {/* 파일 선택을 위한 인풋 */}
            <label htmlFor="video-upload" className="file-upload-label">
                {video ? video.name : "Choose a Video"}
            </label>
            <input
                id="video-upload"
                type="file"
                accept="video/*"
                onChange={handleVideoChange}
                style={{ display: "none" }} // 기본 input은 숨기고, label을 클릭하여 선택하도록 설정
            />
            <button onClick={handleUpload} disabled={status === 'Uploading...'}>
                {status === 'Uploading...' ? 'Uploading...' : 'Upload Video'}
            </button>
            <div>{status}</div>

            {spriteImageUrl && (
                <div>
                    <h3>Generated Sprite Image:</h3>
                    <img src={spriteImageUrl} alt="Sprite Image" />
                </div>
            )}
        </div>
    );
}

export default SpriteImage;
