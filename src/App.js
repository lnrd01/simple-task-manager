import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTask, removeTask } from './features/taskSlice'; // Import removeTask
import './App.css';

function App() {
  const [taskInput, setTaskInput] = useState('');
  const tasks = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (taskInput.trim() === '') return;
    dispatch(addTask(taskInput));
    setTaskInput('');
  };

  return (
    <div className='app-container'>
      <h1>Redux Task Manager</h1>
      <h2>By Christian Lenard Melecia</h2>
      
      <form onSubmit={handleAddSubmit}>
        <input
          type="text"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          placeholder="What do you need to do?"
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <span>{task.text}</span>
            <button 
              className="delete-btn" 
              onClick={() => dispatch(removeTask(task.id))}
            >X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;