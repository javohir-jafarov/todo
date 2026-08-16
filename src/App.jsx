import React, {useState} from 'react'
import Task from './components/Task'
const App = () => {
  let [tasks, setTasks] = useState(['shower', 'fix phone'])  
  return (
    <div>
      <div className=''>
        <h1>To-Do</h1>
        <ul>
          {tasks.map(((task, index) => (<Task kalit={index} name={task}/>)))}
        </ul>
      </div>
    </div>
  )
}

export default App