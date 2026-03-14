/* eslint-disable react/display-name */
import React, { useRef, useEffect, useState } from "react";


const VideoFrame = React.forwardRef(({ sources, styles, videoOptions }, refs) => {
  const videoRef = useRef(null);
  const [target, setTarget] = useState(videoRef.current);
  const { player, playerReset } = useVideo({
    videoTarget: target,
    options: { sources, ...videoOptions },
  });

  useEffect(() => {
    if (player) playerReset();
  }, [sources]);

  useEffect(() => {
    if (videoRef.current) {
      setTarget(videoRef.current);
      playerReset();
    }
  }, [videoRef]);

  return (
    <div ref={refs}>
      <div ref={videoRef} style={styles} />
    </div>
  );
});

export default VideoFrame;
