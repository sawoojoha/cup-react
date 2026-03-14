import React, { useEffect, useState } from 'react';
import { useRecoilState, useRecoilValue } from 'recoil';
import { userState } from '../recoil/user';
import { Outlet } from 'react-router-dom';
import { Google } from '../login/Google';
import { backend_url } from '../utils';




const AuthRoutes = () => {
  const [user, setUser] = useRecoilState(userState);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const run = async () => {
      const token = localStorage.getItem("accessToken");

      if (!token || !user) {
        setChecking(false);
        return;
      }

      try {
        const res = await fetch(`${backend_url}/api/v1/user/check`, {
          method: "GET",
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.status === 401) {
          localStorage.removeItem("accessToken");
          setUser(null);
        }
      } catch (e) {
        // 네트워크 에러는 선택: 유지하거나 로그아웃하거나
        console.error(e);
      } finally {
        setChecking(false);
      }
    };

    run();
  }, [user, setUser]);

  if (checking) return <div>인증 확인 중...</div>;

  // 최종 게이트
  const token = localStorage.getItem("accessToken");
  return user && token ? <Outlet /> : <Google />;
};

export default AuthRoutes;