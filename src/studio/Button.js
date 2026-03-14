import React  from 'react';
import { useRecoilState } from 'recoil';
import { isEditingState, modalActivceState } from '../recoil/channel';
import Videoupload from '../modal/Videoupload';
import Videoedit from '../modal/Videoedit';
import { boardOrVideoState } from '../recoil/video';


const Button = ({selectedVideo , setVideos, setSelectedVideo}) => {


const [active, setActive] = useRecoilState(modalActivceState)
const [isEditing, isSetEditing] = useRecoilState(isEditingState)



const [seeVideo, seeBoard] = useRecoilState(boardOrVideoState);


console.log(seeVideo)

    return (
         <div className='createVideo'>
  
            
        <label id="modalBtn" onClick={()=> {setActive(true);isSetEditing(false)}}> 만들기
</label>


<span onClick={() => { seeBoard(false); }}>비디오</span>
<span  style={{marginLeft:"30px"}}  onClick={() => { seeBoard(true); }}>게시판</span>

<span  style={{marginLeft:"30px"}}  onClick={() => { seeBoard(true); }}>사진첩</span>


        <input type="checkbox" id="modal-status"  checked={active} onChange={()=>{}}/>

           
{isEditing ? <Videoedit selectedVideo={selectedVideo}  setVideos={setVideos} />: <Videoupload/>}
          </div>



    );
};

export default Button;