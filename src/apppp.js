import React, { useEffect, useRef, useState } from 'react';
import dashjs from 'dashjs';

const Apppp = () => {

    const [videoId, setVideoId] = useState('');
    const [segmentId, setSegmentId] = useState(0);
    const [message, setMessage] = useState('');
    const [videoUrl, setVideoUrl] = useState('');
    const [isLoading, setIsLoading] = useState(false);
  
    // 세그먼트 업로드 요청
    const handleSegmentVideo = async () => {
      setMessage('');
      setIsLoading(true);
      try {
        const response = await fetch(`http://localhost:8123/video/${videoId}/segment`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        });
  
        if (!response.ok) {
          throw new Error('Failed to segment video: ' + (await response.text()));
        }
  
        const data = await response.text();
        setMessage(data);
      } catch (error) {
        setMessage('Error: ' + error.message);
      } finally {
        setIsLoading(false);
      }
    };
  
    // 세그먼트 가져오기 및 재생
    const fetchSegment = async () => {
      setMessage('');
      setIsLoading(true);
      try {
        const response = await fetch(`http://localhost:8123/video/${videoId}/segment/${segmentId}`);
  
        if (!response.ok) {
          throw new Error('Failed to fetch video segment.');
        }
  
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
      } catch (error) {
        setMessage('Error fetching segment: ' + error.message);
      } finally {
        setIsLoading(false);
      }
    };
  
    return (
      <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <h1>Video Segmentation & Playback</h1>
  
        {/* 비디오 세그먼트 업로드 */}
        <div style={{ marginBottom: '20px' }}>
          <h2>Segment Video</h2>
          <input
            type="text"
            placeholder="Enter Video ID"
            value={videoId}
            onChange={(e) => setVideoId(e.target.value)}
            style={{ marginRight: '10px', padding: '5px' }}
          />
          <button onClick={handleSegmentVideo} disabled={!videoId || isLoading} style={{ padding: '5px 10px' }}>
            {isLoading ? 'Processing...' : 'Segment Video'}
          </button>
        </div>
  
        {/* 비디오 세그먼트 재생 */}
        <div style={{ marginBottom: '20px' }}>
          <h2>Play Segment</h2>
          <input
            type="number"
            placeholder="Enter Segment ID"
            value={segmentId}
            onChange={(e) => setSegmentId(e.target.value)}
            style={{ marginRight: '10px', padding: '5px' }}
          />
          <button onClick={fetchSegment} disabled={!videoId || !segmentId || isLoading} style={{ padding: '5px 10px' }}>
            {isLoading ? 'Fetching...' : 'Play Segment'}
          </button>
        </div>
  
        {/* 메시지 및 결과 */}
        {message && <p style={{ color: 'red' }}>{message}</p>}
  
        {/* 비디오 재생 */}
        {videoUrl && (
          <div>
            <h3>Segment {segmentId} Preview</h3>
            <video controls style={{ width: '100%', maxWidth: '600px' }}>
              <source src={videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        )}
      </div>
    );
  }

export default Apppp;