import React, { useState } from 'react'
import './sort.css'
import { data } from '../Data'
import User from '../user/User'
import nn from '../../assets/nur.jpg'  

function Sort() {

  const [age, setAge] = useState("all")
  const [kkn, setKkn] = useState(data)

  function upKnn() {
    const nnk = kkn.map((item) =>
      item.name === "khazbik"
        ? { ...item, name: "Nurlan", age: 17, img: nn, ulut: 'Kyrgyz' }
        : item
    )

    setKkn(nnk)
  }

  function renderAge() {

    let filtered = kkn

    if (age === "under18") {
      filtered = kkn.filter(el => el.age < 18)
    } else if (age === "over30") {
      filtered = kkn.filter(el => el.age > 30)
    }

    return filtered.map(el => <User key={el.name} data={el} />)
  }

  return (
    <div className='container'>
      
  

      <div className="group">
        <button onClick={() => setAge("all")} className='btn'>All</button>
         <button onClick={upKnn} className='btn'>N K</button>
        <button onClick={() => setAge("under18")} className='btn'>18 den kichine</button>
        <button onClick={() => setAge("over30")} className='btn'>30 dan chon</button>
      </div>

      <div className="box">
        {renderAge()}
      </div>

    </div>
  )
}

export default Sort
