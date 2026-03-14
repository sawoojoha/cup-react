import React, { useEffect, useState } from "react";
import styles from "./VideoDozen.module.css";
import { Link } from "react-router-dom";
import { userState } from "../recoil/user";
import { useRecoilState } from "recoil";
import { addComment, fetchComments } from "../utils";

function VideoDozen({ sideVideo, videoId }) {
  const [tab, setTab] = useState("video");
  const [user] = useRecoilState(userState);
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState("");

  useEffect(() => {
    fetchComments(videoId, setComments);
  }, [videoId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    const commentData = {
      userId: user?.userId,
      userName: user?.name,
      userPicture: user?.picture,
      content,
    };

    await addComment(videoId, commentData);
    setContent("");
    fetchComments(videoId, setComments);
  };

  return (
    <div className={styles.container}>
      {/* 탭 영역 */}
      <div className={styles.tabs}>
        <button
          className={`${styles.tabBtn} ${tab === "video" ? styles.active : ""}`}
          onClick={() => setTab("video")}
        >
          비디오
        </button>
        <button
          className={`${styles.tabBtn} ${tab === "comment" ? styles.active : ""}`}
          onClick={() => setTab("comment")}
        >
          댓글
        </button>
      </div>

      {/* 콘텐츠 영역 */}
      {tab === "video" ? (
        <div className={styles.videoList}>
          {sideVideo?.map((video) => (
            <div key={video.id} className={styles.videoItem}>
              <Link to={`/watch?videoId=${video.id}`}>
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  className={styles.thumbnail}
                />
              </Link>
              <div className={styles.videoInfo}>
                <h4 className={styles.videoTitle}>{video.title}</h4>
                <p className={styles.videoMeta}>{video.nickname}</p>
                <p className={styles.videoMeta}>조회수 {video.views}회</p>
                <p className={styles.videoMeta}>좋아요 {video.likeCounts}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.commentSection}>
          <form className={styles.commentForm} onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="댓글을 입력하세요..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className={styles.commentInput}
            />
            <button type="submit" className={styles.commentSubmit}>
              등록
            </button>
          </form>
          <div className={styles.commentList}>
            {comments?.map((comment, index) => (
              <div key={index} className={styles.commentItem}>
                <img
                  src={comment.userPicture}
                  alt={comment.userName}
                  className={styles.commentAvatar}
                />
                <div>
                  <strong>{comment.userName}</strong>
                  <p>{comment.content}</p>
                  <small>
                    {new Date(comment.timestamp).toLocaleString("ko-KR")}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default VideoDozen;
