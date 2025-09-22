// import './App.css'
// import { Blogs } from './Router/Blogs'
// import { Blogslist } from './Router/Blogslist'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
// import { useState } from 'react'
// import { Todoapp } from './Todo/todoapp'
import {Register} from './routerdom/Register'
import { Home } from './routerdom/Home'
import { Login } from './routerdom/Login'

function App() {
    //   const[blogs,setblog]=useState([])


  return (
    <>

    <BrowserRouter>
    <Routes>
        <Route path='/' element={<Register/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/home' element={<Home/>}/>

    </Routes>
    </BrowserRouter>
    {/* <Todoapp/> */}
    {/* <BrowserRouter>
    <Routes>
        <Route path='/' element={<Blogs blogs={blogs} setblog={setblog}/> } />
        <Route path='/Blogslist' element={<Blogslist blogs={blogs}/>}/>
       
    </Routes>
    </BrowserRouter>
      */}
    </>
  )
}

export default App
