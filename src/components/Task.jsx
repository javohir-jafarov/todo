import React from 'react'

const Task = (props) => {
  return <li onClick={props.onClick} key={props.kalit}>{props.name} <button onClick={props.upOnClick}>👆</button></li>

}

export default Task