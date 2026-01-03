
import Header from './components/Header'
import Button from './components/Button';
import InputBox from './components/InputBox';
import TaskList from './components/TaskList';
import { useState } from 'react';

function App() {
  const [task, setTask] = useState("");
  const [tasks , setTasks] = useState([]);

  const addTask = ()=>{
    if(task.trim() === "") return;
    setTasks([...tasks ,task]);
    setTask("");
  };

  const deleteTask = (indexToDelete) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelete));
  };

  return (
    <>
    <Header/>
    <div className='flex gap-3 mx-90 my-10'>
    <InputBox task ={task} setTask = {setTask}/>
    <Button addTask = {addTask}/>
    </div>
    <TaskList tasks={tasks} deleteTask={deleteTask}/>
    
    </>
  );
}

export default App
