import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ToDo from './todo.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>React</h1>
      <ToDo task="learn react" isDone={true}></ToDo>
      <ToDo task="Revise JS" isDone={true}></ToDo>
    </>
  )
}

export default App
