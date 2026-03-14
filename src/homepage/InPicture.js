import React from 'react'
    import { useLocation } from "react-router-dom";
function InPicture() {


const location = useLocation();
const params = new URLSearchParams(location.search);
const title = params.get("title");
const pic = params.get("pic")

  return (
    <div>InPicture
        <p>{title}</p>
        <img src={pic}></img>
    </div>

  )
}

export default InPicture