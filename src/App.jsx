import React, {useState} from 'react'
import Task from './components/Task'
const App = () => {
  let [tasks, setTasks] = useState([])  
  let handleAdd = () => {
    let taskInput = document.getElementById('taskInput').value
    document.getElementById('taskInput').value = ''
    setTasks(t => [...t, taskInput])
  }
  // let handleRemove = (e) => {
  //   setTasks(t => t.filter((_, i) => (i !== e)))
  // }
  
  return (
    <div className='flex flex-col max-w-[500px] mx-auto bg-[#00000080] p-4 rounded-2xl'>
      <div className=''>
        <h1 className='text-center'>To-Do</h1><br />
        <input className='' type="text" placeholder='Add Task...' id='taskInput' /> 
        <button onClick={handleAdd}>Add</button>
        <ul className='flex flex-col gap-4'>
          {tasks.map(((task, index) => (<Task  onClick={() => {handleRemove(index)}} kalit={index} name={task}/>)))}
        </ul>
        
      </div>
    </div>
  )
}

export default App