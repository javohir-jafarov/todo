import React from 'react'

const Task = (props) => {
  return <li onClick={props.onClick} key={props.kalit}>{props.name} </li>

}

export default Task