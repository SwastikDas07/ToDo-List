import React from 'react';
import tick from '../tick.png';
import not_tick from '../not_tick.png';
import deleteIcon from '../delete.png'; // renamed

function Todoitem({ text, isDone, onToggle, onDelete }) {
  return (
    <div className='flex items-center justify-between my-3'>
      {/* Left side: tick / not_tick icon + task text */}
      <div 
        className='flex items-center gap-2 cursor-pointer' 
        onClick={onToggle}
      >
        <img 
          src={isDone ? tick : not_tick} 
          alt="status" 
          className='w-5 h-5'
        />
        <p className={isDone ? 'line-through text-gray-400' : ''}>
          {text}
        </p>
      </div>

      {/* Right side: delete icon */}
      <img 
        src={deleteIcon} 
        alt="delete" 
        className='w-5 h-5 cursor-pointer'
        onClick={onDelete}
      />
    </div>
  );
}

export default Todoitem;


