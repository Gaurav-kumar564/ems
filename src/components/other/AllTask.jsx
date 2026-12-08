import React from 'react'
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthProvider';

const AllTask = () => {
    const authData=useContext(AuthContext);
  return (
    <div className='bg-[#1c1c1c] p-5 rounded mt-5  '>
      <div className='bg-red-400 mb-2 py-2 px-4 flex justify-between rounded'>
            <h2 className='w-1/5 bg-red-600'>Employee Name</h2>
            <h2 className='w-1/5 bg-red-600'>New Task</h2>
            <h5 className='w-1/5 bg-red-600'>Active Task</h5>
            <h5 className='w-1/5 bg-red-600'>Completed </h5>
            <h5 className='w-1/5 bg-red-600'>Failed </h5>


        </div>
        <div className=' overflow-auto'>
            {authData.employees.map(function(elem){
              return <div className='bg-emerald-500  mb-2 py-2 px-4 flex justify-between rounded'>
                  <h2 className='w-1/5'>{elem.firstName}</h2>
                  <h2 className='w-1/5 text-blue-600'>{elem.taskNumbers.newTask}</h2>
                  <h5 className='w-1/5 text-yellow-400'>{elem.taskNumbers.active}</h5>
                  <h5 className='w-1/5 text-white-600'>{elem.taskNumbers.completed}</h5>
                  <h5 className='w-1/5 text-red-600'>{elem.taskNumbers.failed}</h5>

          </div>

      })}


        </div>
      
      
        

    </div>
  )
}

export default AllTask;