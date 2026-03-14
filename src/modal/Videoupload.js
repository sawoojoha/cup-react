import React, { useEffect, useRef } from 'react';
import { modalActivceState } from '../recoil/channel';
import { useRecoilState, useSetRecoilState } from 'recoil';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFileArrowUp, faUpload } from '@fortawesome/free-solid-svg-icons';

const Videoupload = () => {

    const [active, setActive] = useRecoilState(modalActivceState)
      const containerRef = useRef(null);
    console.log("active " +active)
        useEffect(() => {
         function handleClickOutside(event) {
           if (containerRef.current && !containerRef.current.contains(event.target)) {
             setActive(false);  // 외부 클릭 시 드롭다운 메뉴 닫기
           }
         }
       
         document.addEventListener("mousedown", handleClickOutside);
       
         return () => {
           document.removeEventListener("mousedown", handleClickOutside);
         };
       }, []);


    return (
        <>
         {active && (
        <div id="modal-wrap"ref={containerRef} >
        <div id="modal-box">
        <div>
             <div className='modalTop'>
                <span>업로드</span>
                <label className='myButton'  onClick={()=> {setActive(false); }} >X</label>
            </div>
                        <div className='toUpload'>
              <div className='uploadHolder'>
                 <label className='uploadBtn' htmlFor='modalUpload' ><FontAwesomeIcon icon={faFileArrowUp} style={{width: "50px", height:"50px", color:"white"}}/></label>
           <label htmlFor='modalUpload'><h2 style={{cursor: "pointer"}}>동영상 업로드</h2></label> 
            <label htmlFor='modalUpload' className='uploadBlock' >파일 선택</label>
            <p>동영상 업로드</p>
            </div>  
            </div>
        </div>
              </div>

              <label id="modal-bg"  onClick={()=> {setActive(false); }} />
            </div>
        
         )}
         </>
    );
};

export default Videoupload;