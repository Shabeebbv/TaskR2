import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export const Blogs = ({blogs,setblog}) => {
  const[title,settitle]=useState('')

  const[body,setbody]=useState('')

  const navigate=useNavigate()


  const datas=(e)=>{
    e.preventDefault()
    setblog([...blogs,{body,title}])

      settitle('')
  setbody('')

  navigate('/Blogslist')  


  }


  return (
    <>
    <h1>Add Blogs</h1>
    <form onSubmit={datas}>
    <div>Title<input type="text" value={title} placeholder='Title of blog' onChange={((e)=>settitle(e.target.value))} /></div>
    <div>Body <input type="text" value={body}  placeholder='Body of blog' onChange={((e)=>setbody(e.target.value))} /></div>
    <div><button type='submit'>submit</button></div>
    </form>
    </>
  )
}
