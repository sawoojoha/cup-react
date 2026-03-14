import React, { useState, useEffect } from 'react';
import SockJS from 'sockjs-client';
import { over } from 'stompjs';
import { userState } from '../recoil/user';
import { useRecoilState } from 'recoil';
import Header from '../layouts/Header';
import { Link } from 'react-router-dom';
import { backend_url } from '../utils';
// 전역 stompClient 변수
let stompClient = null;

export const Stream = () => {
  const [user] = useRecoilState(userState);
  const [privateChats, setPrivateChats] = useState(new Map());     
  const [publicChats, setPublicChats] = useState([]); 
  const [tab, setTab] = useState("CHATROOM");
  const [userData, setUserData] = useState({
    username: user?.name || 'guest',
    receivername: '',
    connected: false,
    message: ''
  });



  const [boards, setBoards] = useState([]); // 게시판 데이터를 저장할 상태

  // 모든 게시판을 가져오는 함수
  const fetchBoards = async () => {
    try {
      const response = await fetch(`${backend_url}/api/v1/board`); // 서버의 GET 요청
      if (!response.ok) {
        throw new Error('게시판 데이터를 가져오는 데 실패했습니다.');
      }
      const boardsData = await response.json(); // 서버에서 받은 JSON 응답
      console.log(boardsData)
      setBoards(boardsData); // 상태 업데이트
    } catch (error) {
      console.error('게시판 데이터 로드 오류:', error);
      alert('게시판을 불러오는 데 문제가 발생했습니다.');
    }
  };

  // 컴포넌트가 마운트될 때 fetchBoards 호출
  useEffect(() => {
    fetchBoards();
  }, []);





  const fetchMessagesFromLast30Seconds = async () => {
    try {
      const response = await fetch(`${backend_url}/api/chat/last-30-seconds`);
      if (!response.ok) {
        throw new Error(`네트워크 응답이 좋지 않습니다. 상태 코드: ${response.status}`);
      }
      const fetchedMessages = await response.json(); 
      
      // 문자열을 객체로 변환하고 publicChats에 추가
      const parsedMessages = fetchedMessages.map(message => JSON.parse(message));
      // 가져온 메시지를 publicChats에 추가
      setPublicChats(prevChats => [...parsedMessages, ...prevChats]);
    } catch (error) {
      console.error('30초 전 메시지를 가져오는 중 오류 발생:', error);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      connect(); // 3초 후에 연결 시작
      fetchMessagesFromLast30Seconds(); // 30초 전 메시지 가져오기
    }, );

    return () => clearTimeout(timer); // 컴포넌트 언마운트 시 타이머 정리
  }, []);

  useEffect(() => {
    return () => {
      if (stompClient) {
        stompClient.disconnect(() => {
          console.log('Disconnected');
        });
      }
    };
  }, []);



  // 연결 함수
  const connect = () => {
    let Sock = new SockJS(`${backend_url}/ws`);
    stompClient = over(Sock);
    stompClient.connect({}, onConnected, onError);
  };

  // 연결 후 호출되는 함수
  const onConnected = () => {
    setUserData(prev => ({ ...prev, connected: true }));
    stompClient.subscribe('/chatroom/public', onMessageReceived);
    userJoin();
  };

  const userJoin = () => {
    var chatMessage = {
      senderName: userData?.username,
      status: "JOIN"
    };
    stompClient.send("/app/message", {}, JSON.stringify(chatMessage));
  };

  const onMessageReceived = (payload) => {
    var payloadData = JSON.parse(payload.body);
    
    // 'JOIN' 메시지 처리: 메시지가 없거나 null일 경우 무시
    if (payloadData.status === "JOIN" && (!payloadData.message || payloadData.message.trim() === '')) {
      console.log('JOIN 메시지 또는 null 메시지, 무시됨');
      return; // JOIN 메시지에서 message가 없으면 무시
    }
  
    // 메시지가 null이거나 공백이면 처리하지 않음
    if (!payloadData.message || payloadData.message.trim() === '') {
      console.log('빈 메시지 또는 null 메시지, 무시됨');
      return; // 메시지가 null 또는 빈 값인 경우 처리하지 않음
    }
    
    setPublicChats(prevChats => {
      const updatedChats = [...prevChats, payloadData];
      return updatedChats;
    });
  };


  const onError = (err) => {
    console.error('Error:', err);
  };

  const handleMessage = (event) => {
    const { value } = event.target;
    setUserData(prev => ({ ...prev, message: value }));
  };


  // 메시지 전송 함수
  const sendValue = () => {
    // 메시지가 비어있으면 전송하지 않음
    if (userData.message.trim() === '') return; // 공백 문자열도 체크

    if (stompClient) {
      var chatMessage = {
        senderName: userData?.username,
        message: userData.message,
        status: "MESSAGE"
      };
      stompClient.send("/app/message", {}, JSON.stringify(chatMessage));
      setUserData(prev => ({ ...prev, message: '' })); // 메시지 전송 후 필드 비우기
    }
  };



  const handleUsername = (event) => {
    const { value } = event.target;
    setUserData(prev => ({ ...prev, username: value }));
  };

  const registerUser = () => {
    connect();
  };


  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault(); // 기본 엔터 키 행동 방지
      sendValue(); // 엔터 키가 눌렸을 때 sendValue 호출
    }
  };

  useEffect(() => {
    // cleanup function to disconnect the WebSocket connection
    return () => {
      if (stompClient) {
        stompClient.disconnect(() => {
          console.log('Disconnected');
        });
      }
    };
  }, []);

  return (
    <div>

      <div > <Link to="/"> <div className='textContainer'> </div></Link></div>
    



      <div className="container" spellCheck="false">
        {userData.connected ? (
          <div className="chat-box">
            {/* 채팅 탭 및 메시지 목록 */}
            {tab === "CHATROOM" && (
              <div className="chat-content">
                <ul className="chat-messages">
                  {publicChats.map((chat, index) => (
                    <li className={`message ${chat.senderName === userData.username && "self"}`} key={index}>
                      {chat.senderName !== userData.username && <div className="avatar">{chat.senderName}</div>}
                      <div className="message-data">{chat.message}</div>
                      {chat.senderName === userData.username && <div className="avatar self">{chat.senderName}</div>}
                    </li>
                  ))}
                </ul>
                <div className={`send-message ${user ? '' : 'tooltip'}`} >
                  <input
                    type="text"
                    className="input-message"
                    placeholder="Enter the message"
                    value={userData.message}
                    onChange={handleMessage}
                    onKeyDown={handleKeyDown} // 엔터 키 핸들러 추가
                    disabled={!user}
                  /> 
                  <button type="button"  onClick={sendValue} className={`send-button ${user ? '' : 'tooltip'}`}   disabled={!user} >
                    Send
                    {!user && ( // user가 없을 때만 보이도록 설정
        <span className="tooltiptext tooltip-top">
          {'로그인을 해야 이용할 수 있는 서비스 입니다'}
        </span>
      )}
                  </button>
                </div>
              </div>
            )}
            {/* Private chat content here */}
          </div>
        ) : (
        <></>
        )}
      </div>
    </div>
  );
};

export default Stream;