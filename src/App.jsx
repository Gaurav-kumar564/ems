import React, {  useContext } from 'react'
import { useEffect, useState} from 'react'
import Login from './components/Auth/Login'
import EmployeDashboard from './components/Dashboard/EmployeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { setLocalStorage } from './utils/localStorage'
import { AuthContext } from './context/AuthProvider'

const App = () => {
  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);
  const authData=useContext(AuthContext);

  useEffect(()=>{
    setLocalStorage();
    const loggedInUser = localStorage.getItem('loggedInUser');
    if(loggedInUser){
      const userData=JSON.parse(loggedInUser);
      setUser(userData.role);
      setLoggedInUserData(userData.data);
    }
  }, [])

  const handlelogin= (email, password)=>{
    if(email === 'admin@example.com' && password === '123') {
      setUser('admin');
      localStorage.setItem('loggedInUser', JSON.stringify({email, role: 'admin'}));
    }else if(authData ) {
        const employee = authData.employees.find(emp => emp.email === email && emp.password === password);
        if(employee){
          setUser('employee');
          setLoggedInUserData(employee);
          localStorage.setItem('loggedInUser', JSON.stringify({role: 'employee', data: employee}));
        }
      
    }else{
      alert('Invalid credentials');
    }
  }
  
  return (
    <>
      {!user? <Login handlelogin={handlelogin}/>: '' }
      {user=='admin' ? <AdminDashboard changeUser={setUser} /> :  user=='employee' ? <EmployeDashboard changeUser={setUser} data={loggedInUserData} /> : ''}
    </>
  )
}

export default App