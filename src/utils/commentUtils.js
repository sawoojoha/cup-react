import { backend_url } from "./env";

export const fetchComments = async ( videoId, setComments) => {
  try {
        const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기
    const response = await fetch(`${backend_url}/comments/get/${videoId}`,{
       credentials: "include", // ✅ 세션 사용 시 필수

      headers: { Authorization: `Bearer ${token}` },
    });
    if (response.ok) {
      const data = await response.json();
      console.log(data);
      const flattenedComments = data.flat();
      setComments(flattenedComments);
    } else {
      console.error("댓글을 가져오는 데 실패했습니다.");
    }
  } catch (error) {
    console.error("댓글 가져오기 오류:", error);
  }
};

export const addComment = async (videoId, commentData) => {
  try {
        const token = localStorage.getItem("accessToken"); // ✅ 토큰 가져오기
    const response = await fetch(`${backend_url}/comments/add/${videoId}`, {
      method: "POST",
       credentials: "include", // ✅ 세션 사용 시 필수

                           headers: {
  "Content-Type": "application/json",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
},
      body: JSON.stringify(commentData),
    });

    if (response.ok) {
      console.log("댓글이 성공적으로 추가되었습니다!");
    } else {
      console.error("댓글 추가에 실패했습니다.");
    }
  } catch (error) {
    console.error("댓글 추가 오류:", error);
  }
};