import React from 'react'

function BoardList({ board }) {
  return (
    <div>
        <h6>{board.title}</h6>
        <p>{board.description}</p>
    </div>

  )
}

export default BoardList