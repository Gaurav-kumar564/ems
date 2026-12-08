import React from 'react'

const Header = (props) => {

  const logOutUser=()=>{
    localStorage.setItem('loggedInUser', '');
    props.changeUser(' '); 
  }
  return (
    <div className='flex items-end justify-between'>
        <h1 className='text-2xl'>hello <br /> <span className='text-3xl'>hello</span></h1>  
        <button onClick={logOutUser} className='bg-red-500 text-white px-5 py-2 rounded-sm'>logout</button>
    </div>
  )
}

export default Header;