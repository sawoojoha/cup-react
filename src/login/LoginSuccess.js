import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useRecoilState } from "recoil";
import { userState } from "../recoil/user";
import { backend_url } from "../utils";

const LoginSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useRecoilState(userState);
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    // 1) URL에서 token 꺼내서 저장
    const params = new URLSearchParams(location.search);
    const tokenFromUrl = params.get("token");

    if (tokenFromUrl) {
      localStorage.setItem("accessToken", tokenFromUrl);
      console.log("token saved:", tokenFromUrl);
    }

    // 2) localStorage에서 token 가져오기
    const token = localStorage.getItem("accessToken");
    if (!token) {
      console.log("No token found");
      navigate("/login/failure");
      return;
    }

    // 3) 내 정보 요청 (백엔드 주소 주의)
    fetch(`${backend_url}/api/v1/user/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Failed: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        console.log("me:", data);
        setUser(data);
        setUserInfo(data);
        navigate("/");
      })
      .catch((err) => {
        console.error(err);
        navigate("/login/failure");
      });
  }, [location.search, navigate, setUser]);

  return (
    <div>
      <h1>로그인 성공</h1>
      {userInfo ? (
        <div>
          <p>환영합니다, {userInfo.name}!</p>
          <img
            src={userInfo.createdPicture ? userInfo.createdPicture : userInfo.picture}
            alt="프로필"
          />
          <p>이메일: {userInfo.email}</p>
          <p>사용자 ID: {userInfo.id}</p>
        </div>
      ) : (
        <p>사용자 정보를 로딩 중...</p>
      )}
    </div>
  );
};

export default LoginSuccess;
