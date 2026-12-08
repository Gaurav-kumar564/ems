import React, { useState } from 'react'

export const CreateTask = () => {

  const [taskTitle, setTaskTitle] = useState('');
  const [taskDate, setTaskDate] = useState('');
  const [asignTo, setAsignTo] = useState('');
  const [category, setCategory] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [newTask, setnewTask] = useState({});

  const submitHandler=(e)=>{
    e.preventDefault();
    setnewTask({taskTitle, taskDate,  category, taskDescription, active:false, newTask:true, failed: false, completed: false});
    const data=JSON.parse(localStorage.getItem('employees'));
    data.forEach(function(elem){
      if(elem.firstName === asignTo){
        elem.tasks.push(newTask); 
        console.log(elem);
       }
    })
    setTaskDate('');
    setTaskTitle('');
    setAsignTo('');
    setCategory('');
    setTaskDescription(''); 

    console.log('submit');
  }
  return (
    <div>
         <div className="p-5 bg-[#1c1c1c] mt-7 rounded">
        
        <form onSubmit={(e)=>{
          submitHandler(e);
        }} className="flex flex-wrap w-full items-start justify-between">

          {/* LEFT SIDE */}
          <div className="w-1/2">

            <div>
              <h3 className="text-sm text-gray-300 mb-0.5">Task Title</h3>
              <input
                value={taskTitle}
                onChange={(e)=>{
                  setTaskTitle(e.target.value)
                }}
                type="text"
                placeholder="Make a UI design"
                className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"
              />
            </div>

            <div>
              <h3 className="text-sm text-gray-300 mb-0.5">Date</h3>
              <input
                value={taskDate}
                onChange={(e)=>{
                  setTaskDate(e.target.value)
                }}
                type="date"
                className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"
              />
            </div>

            <div>
              <h3 className="text-sm text-gray-300 mb-0.5">Assign To</h3>
              <input
                type="text"
                placeholder="employee name"
                className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"
                value={asignTo}
                onChange={(e)=>{
                  setAsignTo(e.target.value)
                }}
              />
            </div>

            <div>
              <h3 className="text-sm text-gray-300 mb-0.5">Category</h3>
              <input
                value={category}
                onChange={(e)=>{
                  setCategory(e.target.value)
                }}
                type="text"
                placeholder="design, dev, etc"
                className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"
              />
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="w-2/5 flex flex-col items-start">

            <h3 className="text-sm text-gray-300 mb-0.5">Description</h3>

            <textarea
              value={taskDescription}
              onChange={(e)=>{
                setTaskDescription(e.target.value)
              }}
              className="w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400"
              placeholder="Enter task description"
            ></textarea>

            <button
              className="bg-emerald-500 py-3 px-5 hover:bg-emerald-600 rounded text-sm mt-4 w-full"
            >
              Create Task
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}
