import React from 'react'

export const Blogslist = ({blogs}) => {
  return (
    <>
    <div>
      {blogs.map((data,index)=><div key={index}><p>{data.title}</p><p>{data.body}</p></div>)} </div>
    </>
  )
}
