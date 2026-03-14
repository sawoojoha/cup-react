import React, { useEffect, useState } from "react";
import { backend_url } from "../utils";
import { useParams } from "react-router-dom";
import Layout from "../layouts/Layout";

const TagSearch = () => {


    const [videos, setVideos] = useState([]);
    const { tag } = useParams(); // URL 경로에서 태그 가져오기
  console.log(tag)
    useEffect(() => {
      if (tag) {
        fetchRecommendedVideos(tag);
        console.log(tag)
      }
    }, [tag]);

    useEffect(() => {
  console.log("useEffect 실행, tag:", tag);
  if (tag) {
    fetchRecommendedVideos(tag);
  }
}, [tag]);


  
    const fetchRecommendedVideos = async (tag) => {
      try {
        const response = await fetch(`${backend_url}/api/v1/setting/searchByTag?tag=${encodeURIComponent(tag)}`);
        const data = await response.json();
            // id 기준 중복 제거
    const uniqueVideos = Array.from(
      new Map(data.map(video => [video.id, video])).values()
    );

    setVideos(uniqueVideos);
        console.log(data)
        console.log(tag)
      } catch (error) {
        console.error("추천 영상 불러오기 실패:", error);
      }
    };
  
    return (
      <Layout >
      <div className="p-4">
        <h2 className="text-xl font-bold">#{tag} 관련 추천 영상</h2>
        <div className="grid grid-cols-3 gap-4 mt-4">
          {videos.map((video) => (
            <div key={video.id} className="p-4 border rounded-lg shadow-md">
              <img src={video.thumbnailUrl} alt={video.title} className="w-full h-40 object-cover rounded-md" />
              <h3 className="mt-2 font-semibold">{video.title}</h3>
              <p className="text-sm text-gray-600">{video.nickname}</p>
              <p className="text-xs text-gray-500">조회수: {video.views} | 좋아요: {video.likeCounts}</p>
            </div>
          ))}
        </div>
      </div>
      </Layout>
    );
  };
  export default TagSearch;