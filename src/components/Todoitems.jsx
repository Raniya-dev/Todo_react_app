import React from 'react';
import check from '../assets/check.png'
import deleteIcon from '../assets/deleteIcon.png'
import uncheck from '../assets/uncheck.png'

const Todoitems = ({text , id, isComplete ,deleteTodo,toggle}) => {
  return (
    <div className='flex items-center my-3 gap-2'>
      < div onClick={()=>{toggle(id)}} className = 'flex flex-1 items-center cursor-pointer'>
        <img src={isComplete?check:uncheck} alt=""  className='w-7'/>
        <p className={`text-slate-700 ml-4 text-[17px] decoration-slate-500 ${isComplete?"line-through":""}`}>{text}</p> 
        </div> 
        <img onClick = {()=>{deleteTodo(id)}}src={deleteIcon} alt="" className='w-3.5 cursor-pointer' />
    </div>

  )
}

export default Todoitems
