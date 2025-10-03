import React from "react";
//handlerTask={handlerTask} handrlerCatalogo={handrlerCatalogo} handlerSesion={handlerSesion}
const NavBar = ({ handlerTask, handrlerCatalogo, handlerSesion }) => {
  return (
    <>
      <nav>
        <button onClick={handlerTask}>Tasks</button>
        <button onClick={handrlerCatalogo}>Catalogo</button>
        <button onClick={handlerSesion}>Inicio Sesión</button>
      </nav>
    </>
  );
};

export default NavBar;
