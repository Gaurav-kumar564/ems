import { useState } from 'react'
import React from 'react'

const Login = ({ handlelogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const submitHandler = (e) => {
        e.preventDefault();
        handlelogin(email, password);
        setEmail('');
        setPassword('');

    }
  return (
    <div className='flex h-screen w-screen items-center justify-center'>
        <div className='border-2 border-emerald-600 p-20'>
            <form 
                onSubmit={
                    (e)=>{
                        submitHandler(e);
                    }
                }
            className='flex flex-col items-center justify-center'>
                <input 
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                required className='text-black outline-none bg-transparent border-2 border-emerald-600 text-xl py-3 px-5 rounded-full placeholder:text-white' type='email' placeholder='enter your email' />
                <input 
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    required className='text-black outline-none mt-10 bg-transparent border-2 border-emerald-600 text-xl py-3 px-5 rounded-full placeholder:text-white' type='password' placeholder='enter your password'/>
                <button className='bg-emerald-600 text-white py-3 px-5 mt-10 rounded-full hover:bg-emerald-700' type='submit'>Login</button>
            </form>
        </div>
        
    </div>
  )
}

export default Login