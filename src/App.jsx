import {useState} from 'react'
import TaskTracker from './components/TaskTracker.jsx'
import Catalogo from "./components/Catalogo.jsx"
import AuthRoles from "./components/AuthRoles"
import "./App.css"
import NavBar from './components/NavBar.jsx'

function App() {
  const [currentPage, setCurrentPage] = useState("Home")

  const handlerTask = () => setCurrentPage("Task")
  const handrlerCatalogo = () => setCurrentPage("Catalogo")
  const handlerSesion = () => setCurrentPage("inicioSesion")

  return (
    <>
      {/* <nav>
        <button onClick={handlerTask}>Tasks</button>
        <button onClick={handrlerCatalogo}>Catalogo</button>
        <button onClick={handlerSesion}>Inicio Sesión</button>
      </nav> */}

      <NavBar handlerTask={handlerTask} handrlerCatalogo={handrlerCatalogo} handlerSesion={handlerSesion}/>

      {currentPage === "Task" && <TaskTracker/>}
      {currentPage === "Catalogo" && <Catalogo/>}
      {currentPage === "inicioSesion" &&  <AuthRoles/>}
    </>
  );
}

export default App;