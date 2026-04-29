import { useState, useEffect } from 'react'
import './App.css'

function App() {
 const [tasks, setTasks] = useState (() => {
  try{
    const saved = JASN.parse(localStorage.getItem('tasks'))
    return saved || []
  }

  catch(err) {
    console.log(err.message)
      return []
  }
 })

 const [task, setTask] = useState ('')

 useEffect(() => {
  localStorage.setItem('tasks', JSON.stringify(tasks))
 }, [tasks])


 function addTask() {
 setTasks([...tasks,{ text: task,completed: false}])
 setTask('')
 }

function deleteTask(index){
  const newTasks = tasks.filter((t,i) => i !== index)
  setTasks(newTasks)
}

function moveUp(index) {
  if (index === 0) return;

  const newTasks = [...tasks];
  [newTasks[index], newTasks[index-1]] = [newTasks[index-1], newTasks[index]]
  setTasks(newTasks)
}

function moveDown(index) {
  if (index === tasks.length - 1) return;

  const newTasks = [...tasks];
  [newTasks[index], newTasks[index+1]] = [newTasks[index+1], newTasks[index]]
  setTasks(newTasks)
  }

  function toggleCompleted(index){
    const newTasks = [...tasks]
    newTasks[index].completed = !newTasks[index].completed
    setTasks(newTasks)
  }


  
  return (
    <div className="app">
     <h1>ToDo List App</h1> 

     <div className="inpput-section">
      <input 
      type="text" 
      value={task}
      placeholder='Enter a Task'
      onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTask}>Add</button>
     </div>

     <ul className="task-list">
      {tasks.map((task,index) => (
        <li key={index}>
          <span onClick={() => toggleCompleted(index)} className={task.completed ? 'completed' : ''}>
            {task.text}
            </span>
          <div className="button">
            <button onClick={() => moveUp(index)}>⬆️</button>
            <button onClick={() => moveDown(index)}>⬇️</button>
            <button onClick={() => deleteTask(index)}>❌</button>
          </div>
        </li>
      ))}
     </ul>
    </div>
  )
}

export default App
