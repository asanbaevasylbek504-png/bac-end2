import React from 'react'
import './user.css'
import { data } from '../Data'


function User({data}) {
  return (
   <div className='block'>
    <div>{data.name}</div>
    <div>{data.age}</div>
    <img src={data.img} className='img' />
    <div className='ul'>{data.ulut}</div>
    </div>
  
  )
}

export default User
