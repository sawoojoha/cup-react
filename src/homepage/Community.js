import React, { useEffect, useState } from 'react'
import styles from './Community.module.css'
import { backend_url } from '../utils'
import { Link } from 'react-router-dom';
function Commnuity() {

   const [board, setBoard] = useState([]);

  const boardList = async()=>{
    try{
    const board = await fetch(`${backend_url}/api/v1/board` );

    const res = await board.json();
    console.log(res)
    setBoard(res)
    }
    finally{
      console.log("success")
    }
  }

useEffect(()=>{
  boardList();
},[])




  return (
    <div className={styles.commnuityContainer}>
  <div className={styles.communityHeader}>
    <p>커뮤니티</p>
  </div>

  {board.map((b, index) => (
    <Link
      key={b.id}
      to={`/board/${b.id}?title=${encodeURIComponent(b.title || "")}&description=${encodeURIComponent(b.description || "")}&videoPicture=${encodeURIComponent(b.videoPicture ?? "null")}&videoUrl=${encodeURIComponent(b.videoUrl ?? "null")}`}
    >
      <div className={styles.communityItem}>
       <img
  src={b.videoPicture || "/default-thumbnail.png"}
  alt="썸네일"
  style={{ width: "60px", height: "40px", objectFit: "cover", borderRadius: "4px", backgroundColor: "#e5e7eb" }}
/>
        <p>{b.title}</p>
      </div>
    </Link>
  ))}
</div>
  )
}

export default Commnuity