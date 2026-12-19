import React from 'react'
import {useState} from 'react'

const tasks = [
    {id:1,title:"sun"},
    {id:2,title:"shrav"},
    {id:3,title:"om"},
    {id:4,title:"modihhhhhh"},
    {id:5,title:"brownnga"},
    
]
const Hero = ({title}) => {
      const[count, setCount] = useState(0);
  return (
    <div>
        <ul>
            {tasks.map((task)=>(
                <li key = {task.id}>{task.title}</li>
            ))}
        </ul>
      <h1>{title}</h1>
      <h1>{count}</h1>
      <button onClick={()=>setCount(count+1)}>addition</button>
    </div>
  )

}
export default Hero
