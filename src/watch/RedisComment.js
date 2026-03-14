import React, { useState, useEffect } from "react";
import { fetchComments, addComment } from "../utils/commentUtils";
import { timeAgo } from "../utils/timeAgo";
import { useRecoilState } from "recoil";
import { userState } from "../recoil/user";

function RedisComment({ videoId }) {
  const [user] = useRecoilState(userState);
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState("");

  useEffect(() => {
    fetchComments(videoId, setComments);
  }, [videoId]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();

    if (!user || !user.userId || !user.name || !user.picture) {
      console.error("사용자 정보가 부족합니다.");
      return;
    }

    const commentData = {
      userId: user.userId,
      userName: user.name,
      userPicture: user.picture,
      content: content,
    };

    await addComment(videoId, commentData);
    setContent("");
    fetchComments(videoId, setComments);
  };

  return (
    <div>
      <form onSubmit={handleCommentSubmit}>
        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="댓글을 작성하세요..."
          required
        />
        <button type="submit">댓글 추가</button>
      </form>

      <div>
        {comments.length > 0 ? (
          comments.map((comment, index) => (
            <div key={index} className="comment">
              <img
                src={comment.userPicture}
                alt={comment.userName}
                className="homeUser"
              />
              <div>
                <strong>{comment.userName}</strong>
                <p>{comment.content}</p>
                <span>{timeAgo(comment.timestamp)}</span>
              </div>
            </div>
          ))
        ) : (
          <p>댓글이 없습니다.</p>
        )}
      </div>
    </div>
  );
}

export default RedisComment;
