import React from 'react'
import { useNavigate } from 'react-router-dom'

export const Login = () => {
     const navigate=useNavigate()

    const handlerr=(e)=>{
        e.preventDefault()

        navigate('/Home')
    }
  return (
    <>
    <div><form onSubmit={handlerr}>
        <div>Username: <input type="text" required  /></div><br/>
        <div>password: <input type="password" required /></div><br/>
        <div><button type='submit'>Login</button></div>
        
        </form></div>
    </>
  )
}
