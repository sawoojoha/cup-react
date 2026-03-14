import React from 'react'
import { useState } from "react";
import { backend_url } from '../utils';

function UpdateSearch({ video }) {

  const update = async () => {
    console.log("Sending data:", video); // 🔍 디버깅 로그 추가
    try {
      const response = await fetch(`${backend_url}/api/v1/setting/update`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
            id: video.videoId, // ⬅ videoId를 id로 변경
            thumbnailUrl: video.thumbnailUrl,
            views:video.views,
            title:video.title
        }),
      });
    } catch (error) {
      console.log("에러남")
    }
  };

  return (
    <div>
      <h2>Update Thumbnail</h2>
      <p>Video ID: {video.videoId}</p>
      <p>Current Thumbnail: {video.thumbnailUrl}</p>
      <button onClick={update}>Update</button>
    </div>
  );
}

export default UpdateSearch;