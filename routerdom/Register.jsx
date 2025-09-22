import React from 'react'
import { useNavigate } from 'react-router-dom'

export const Register = () => {

    const navigate=useNavigate()

    const handler=(e)=>{
        e.preventDefault()

        navigate('/login')

    }
  return (
    <>
    <div><form onSubmit={handler}>
        <div>Username: <input type="text" required  /></div><br/>
        <div>password: <input type="password" required /></div><br/>
        <div><button type='submit'>Register</button></div>
        
        </form></div>
    </>
  )
}
