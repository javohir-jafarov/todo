import React, {useState} from 'react'
import Task from './components/Task'
const App = () => {
  let [tasks, setTasks] = useState([])  
  let handleAdd = () => {
    let taskInput = document.getElementById('taskInput').value
    document.getElementById('taskInput').value = ''
    setTasks(t => [...t, taskInput])
  }
  let handleRemove = (e) => {
    setTasks(t => t.filter((_, i) => (i !== e)))
  }
  return (
    <div className='flex flex-col w-fit mx-auto bg-[#00000080] p-4 rounded-2xl'>
      <div className=''>
        <h1>To-Do</h1>
        <input className='border-b-[red] type="text' id='taskInput' /> 
        <button onClick={handleAdd}>Add</button>
        <ul>
          {tasks.map(((task, index) => (<Task onClick={() => {handleRemove(index)}} kalit={index} name={task}/>)))}
        </ul>
        
      </div>
    </div>
  )
}

export default App