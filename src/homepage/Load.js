import {React, useEffect, useState}from 'react'
import Layout from '../layouts/Layout'
import { backend_url } from '../utils';


function Load() {
    const [videos, setVideos] = useState([]);  // 비디오 목록 상태
    const [currentPage, setCurrentPage] = useState(0);  // 현재 페이지 상태
    const [totalPages, setTotalPages] = useState(0);  // 전체 페이지 수 상태

    useEffect(() => {
        const fetchVideos = async () => {
            try {
                // 새 페이지 데이터를 가져옴
                const response = await fetch(`${backend_url}/api/v1/video/videos/page?page=${currentPage}&size=5`);
                const data = await response.json();

                const newVideos = data.content;  // 비디오 목록
                const totalPages = data.totalPages;  // 전체 페이지 수

                // 페이지 변경 시 이전 비디오 목록을 리셋하고 새로운 비디오 목록만 추가
                setVideos(newVideos);
                setTotalPages(totalPages);  // 전체 페이지 수 설정
            } catch (error) {
                console.error("Error fetching videos:", error);
            }
        };

        fetchVideos();  // 비디오 데이터를 가져옴
    }, [currentPage]);  // currentPage가 변경될 때마다 호출

    const handlePageChange = (page) => {
        setCurrentPage(page);  // 페이지 변경 시 상태 업데이트
    };

    return (
        <div>
            <Layout>
                <h1>Video List</h1>
                <ul>
                    {videos.map(video => (
                        <li key={video.id}>
                            {video.title} 
                            <img src={video.thumbnailUrl}/>
                        </li>
                      
                    ))}
                </ul>
                <div>
                    {/* 페이지 버튼 UI */}
                    {Array.from({ length: totalPages }, (_, index) => (
                        <button
                            key={index}
                            onClick={() => handlePageChange(index)}  // 페이지 변경
                            disabled={currentPage === index}  // 현재 페이지에 해당하는 버튼 비활성화
                        >
                            {index + 1}
                        </button>
                    ))}
                </div>
            </Layout>
        </div>
    );
}

export default Load;