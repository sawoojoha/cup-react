
import Layout from '../layouts/Layout';
import { userState } from '../recoil/user';
import { useRecoilState } from 'recoil';
import IdonKnow from './IdonKnow';
import Image from './Image';
import { useMediaQuery } from 'react-responsive';
import Commnuity from './Community';
import { backend_url } from '../utils';
import { useEffect } from 'react';


const Home = () => {
  const [user, setUser] = useRecoilState(userState); // ✅ setUser 추가

  const isMobile = useMediaQuery({ maxWidth: 480 });

  console.log(user);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        console.log("토큰 없음");
        setUser(null); // ✅ Recoil user 초기화
        return;
      }
      try {
        const res = await fetch(`${backend_url}/api/v1/user/check`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.status === 204) {
          console.log("로그인 유효");
        }
        else if (res.status === 401) {
          console.log("토큰 만료");
          localStorage.removeItem("accessToken");
          setUser(null); // ✅ 핵심: Recoil user 삭제
          // navigate("/login");
        }
      }
      catch (err) {
        console.error("서버 오류:", err);
        localStorage.removeItem("accessToken");
        setUser(null); // ✅ 안전하게 초기화
      }
    };
    checkAuth();
  }, [setUser]); // ✅ dependency 추가





  return (
    <>
      <div className="dropdown-bg" />
    <Layout isMobile={isMobile}>

   {isMobile ? <div/> :  <IdonKnow user={user}/>  }
      {isMobile ? <div/> : <Image user={user} />  }
        {isMobile ? <div/> : <Commnuity   user={user} />  }
  </Layout>
  </>
  );
};

export default Home;
