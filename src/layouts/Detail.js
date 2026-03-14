import React, { useState } from 'react'

const Detail = ({  text }) => {

    return (
      <div >
        <button class="tooltip">
      <span class="tooltiptext tooltip-top">{text}</span>
    </button>
      </div>
    );
  };
  
  export default Detail;