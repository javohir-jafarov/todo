import React, {useState} from 'react'
import Task from './components/Task'
const App = () => {
  let [tasks, setTasks] = useState(['shower', 'fix phone'])  
  let handleAdd = () => {
    let taskInput = document.getElementById('taskInput').value
    document.getElementById('taskInput').value = ''
    setTasks(t => [...t, taskInput])
  }
  return (
    <div>
      <div className=''>
        <h1>To-Do</h1>
        <input type="text" id='taskInput'/> <button onClick={handleAdd}>Add</button>
        <ul>
          {tasks.map(((task, index) => (<Task kalit={index} name={task}/>)))}
        </ul>
        
      </div>
    </div>
  )
}

export default App