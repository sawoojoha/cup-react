import React, { useRef, useState } from 'react'
import Header from '../layouts/Header'
import { userState } from '../recoil/user';
import { useRecoilState } from 'recoil';
import { backend_url } from '../utils';

function MyProfile() {

  const [user, setUser] = useRecoilState(userState);
  const sentenceRef = useRef(); // 문장 입력 필드에 접근
  const [responseMessage, setResponseMessage] = useState(""); // 서버 응답 상태


// 이미지 수정 함수
const patchImage = async (e) => {
  try {
    const formData = new FormData();
    formData.append("picture", e.target.files[0]);

    const sex = await fetch(`${backend_url}/api/v1/user/${user.userId}`, {
      body: formData,
      method: "PATCH",
    });
    const sexData = await sex.json();
    console.log(sexData);

    // 이미지 수정 후 상태 업데이트
    setUser((prevUser) => ({
      ...prevUser,
      createdPicture: sexData.createdPicture, // 새로운 picture로 업데이트
      createdName: prevUser.createdName || prevUser.name, // createdName이 없으면 name으로 대체
    }));

    // 리로드 대신 상태 변경으로 해결
    // window.location.reload(); // 리로딩은 필요하지 않음
  } finally {}
};

// 이름 변경 처리 함수
const handleSubmit = async (e) => {
  e.preventDefault();

  const sentence = sentenceRef.current.value; // 문장 입력 필드의 값 가져오기

  if (!sentence) {
    setResponseMessage("문장을 입력해주세요.");
    return;
  }

  try {
    // 'name'을 쿼리 파라미터로 전송
    const response = await fetch(
      `${backend_url}/api/v1/user/${user.userId}/name?name=${encodeURIComponent(sentence)}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json", // 서버가 JSON을 받는다고 가정하지만, 실제로는 쿼리 파라미터로 전송
        },
      }
    );

    if (response.ok) {
      const data = await response.json();
      console.log(data);
      setResponseMessage(data.message || "성공");

      // 이름 업데이트 후 상태 갱신
      setUser((prevUser) => ({
        ...prevUser,
        createdName: sentence, // 새로운 createdName 업데이트
      }));
    } else {
      setResponseMessage("Error: " + response.statusText);
    }
  } catch (error) {
    console.error("Error sending sentence:", error);
    setResponseMessage("문장 전송 중 오류가 발생했습니다.");
  }
};

console.log(user); // updated user 객체

  return (
    <div>
      <Header />
      <img src={user.createdPicture ? user.createdPicture : user.picture} alt="Profile" style={{ borderRadius: '50%' }} />
      <label htmlFor="change">프로필 이미지 변경하기</label>
      <input type="file" id="change" style={{ display: 'none' }} onChange={patchImage} />
      <p>이름 변경하기</p>

      <form onSubmit={handleSubmit}>
        <textarea
          ref={sentenceRef} // 문장 입력 필드에 useRef 연결
          placeholder="문장을 입력하세요"
        />
        <button type="submit">전송</button>
      </form>
      <p>{user.createdName}</p>
      <p>{responseMessage}</p> {/* 응답 메시지 출력 */}
    </div>
  );
}

export default MyProfile;