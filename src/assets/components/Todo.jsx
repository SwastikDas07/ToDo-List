import React, { useEffect, useState } from 'react';
import todo_icon from '../todo_icon.png';
import Todoitem from './Todoitem';

const Todo = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  // Add a task
  const addTask = () => {
    if (newTask.trim() === '') return; // prevent empty tasks
    setTasks([...tasks, { text: newTask, isDone: false }]);
    setNewTask('');
  };

  // Toggle task completion
  const toggleTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].isDone = !updatedTasks[index].isDone;
    setTasks(updatedTasks);
  };

  // Delete task
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  // Load tasks from localStorage on first render
  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    console.log('Loaded from localStorage:', storedTasks);
    setTasks(storedTasks);
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    console.log('Saving to localStorage:', tasks);
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);


  return (
    <div className='bg-white place-self-center w-11/12 max-w-md flex flex-col p-7 min-h-[550px] rounded-xl shadow-lg'>
      
      {/* -------- title --------- */}
      <div className='flex items-center mt-4 gap-3'>
        <img src={todo_icon} alt="To-do icon" className='w-10 h-10' />
        <h1 className='text-3xl font-semibold text-gray-800'>To-Do List</h1>
      </div>

      {/* -------- input box --------- */}
      <div className='flex mt-4 gap-2'>
        <input
          type="text"
          placeholder='Add your task'
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className='flex-1 border border-gray-300 rounded-lg p-2 outline-none'
        />
        <button 
          onClick={addTask}
          className='bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600'
        >
          Add +
        </button>
      </div>

      {/* -------- todo list --------- */}
      <div className='mt-4'>
        {tasks.map((task, index) => (
          <Todoitem
            key={index}
            text={task.text}
            isDone={task.isDone}
            onToggle={() => toggleTask(index)}
            onDelete={() => deleteTask(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Todo;
