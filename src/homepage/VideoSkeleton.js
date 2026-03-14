import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import styles from "./Home.module.css"

function VideoSkeleton() {
  return (
    <div className={styles.videoContainer}>
      {/* 썸네일 자리 */}
      <div className={styles.thumbnailWrapper}>
        <Skeleton
          height={170}   // thumbnailWrapper 높이
          width={310}    // thumbnailWrapper 너비
          borderRadius={20}
        />
      </div>

      {/* 프로필 + 제목 */}
      <div className={styles.Idonknow} style={{ marginTop: 8 }}>
        {/* 프로필 */}
        <Skeleton circle width={50} height={50} />

        {/* 제목 */}
        <div className={styles.Idontknow} style={{ marginLeft: 10, flex: 1 }}>
          <Skeleton
            height={20}          // videoTitle line-height와 맞춤
            width="80%"
            style={{ marginBottom: 4 }}
          />
          <Skeleton
            height={20}
            width="60%"          // 2줄 느낌
          />
        </div>
      </div>
    </div>
  );
}

export default VideoSkeleton;