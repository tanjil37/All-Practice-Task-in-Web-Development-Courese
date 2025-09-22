
import './App.css'
import Users from './component/Users' 
import User from './component/User'
import { useState } from 'react'

function App() {
//   const person = {
//     name : "Tanjil",
//     age: 30,
//     team : "L5",
//     job: "developer"
//   }
// const incressBtn = (value) => {
//   let count  = 0;
//   count = count+value;
//   console.log(count)
// }
const [count, setCount] = useState(0)

const handleCounter = () => {
  setCount(count + 1)
  
}
 

  return (
    <>
     {/* <h1>Hello World!</h1>
    <Users></Users>
    <User user={person}></User>
    <button onClick={()=>incressBtn(5)}>Increas</button>
     */}

      <h1>{count}</h1>
     <button onClick={handleCounter}>Increas</button>
    </>
  )
}

export default App
