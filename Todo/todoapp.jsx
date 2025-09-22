import React, { useState } from 'react'

export const Todoapp = () => {
    const[value,setvalue]=useState('')

    const[data,setdata]=useState([])

    const Adding=()=>{
        setdata([...data,value])

        
    }

  return (
    <>    <div><input type="text" value={value} placeholder='type anything' onChange={((e)=>setvalue(e.target.value))} /> <button>Add</button></div>
    <div><p>{Adding.map((a)=><p>{a}</p>)}<button>Delete</button></p></div>
    </>

  )
}
