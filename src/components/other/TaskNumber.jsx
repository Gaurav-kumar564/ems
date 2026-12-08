import React from 'react'

const TaskNumber = ({data}) => {
  return (
    <div className='flex mt-10 justify-between gap-5 screen '>
        <div className='rounded-xl w-[45%] py-6 px-9 bg-red-500'>
            <h2 className='text-3xl font-semibold'>{data.taskNumbers.newTask}</h2>
            <h2 className='text-xl font-medium'> new tasks</h2>

        </div>
        <div className='rounded-xl w-[45%] py-6 px-9 bg-blue-500'>
            <h2 className='text-3xl font-semibold'>{data.taskNumbers.completed}</h2>
            <h2 className='text-xl font-medium'> new tasks</h2>

        </div>
        <div className='rounded-xl w-[45%] py-6 px-9 bg-green-500'>
            <h2 className='text-3xl font-semibold'>{data.taskNumbers.active}</h2>
            <h2 className='text-xl font-medium'> new tasks</h2>

        </div>
        <div className='rounded-xl w-[45%] py-6 px-9 bg-yellow-500'>
            <h2 className='text-3xl font-semibold'>{data.taskNumbers.failed}</h2>
            <h2 className='text-xl font-medium'> new tasks</h2>

        </div>
    </div>
  )
}

export default TaskNumber