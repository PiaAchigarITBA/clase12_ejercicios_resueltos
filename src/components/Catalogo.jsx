import { useState } from 'react'

const productos = [
  { id: 1, nombre: 'Laptop', categoria: 'electronica', precio: 999 },
  { id: 2, nombre: 'Smartphone', categoria: 'electronica', precio: 599 },
  { id: 3, nombre: 'Vestido', categoria: 'ropa', precio: 25 },
]

function Catalogo() {
  const [categoria, setCategoria] = useState('todos')

  const filtrados = categoria === 'todos'
    ? productos
    : productos.filter(p => p.categoria === categoria)

  const cantidad = filtrados.length

  return (
    <div className="catalogo">
      <h2>2 - Catálogo de Productos</h2>
{/* 1.Renderizo los btn */}
      <div className="filtros">
        {['todos', 'electronica', 'ropa', 'libros'].map((cat) => (
          <button key={cat} onClick={() => setCategoria(cat)}>
            {cat}
          </button>
        ))}
      </div>
{/* 2. Si no es "todos" muestro xq esta filtrando */}
      {categoria !== 'todos' && <p>Filtrando por: <strong>{categoria}</strong></p>}
{/* 3. Muestro cantidad de articulos por categoria */}
      <p>
        Hay {cantidad} {cantidad === 1 ? 'producto' : cantidad > 1 ? 'productos' : 'productos'} en esta categoría.
      </p>
{/* 4. Listado de productos segun el clic el btn */}
      {cantidad === 0 ? (
        <p className='catalogoNoHay'>No hay productos disponibles en esta categoría.</p>
      ) : (
        <ul>
          {filtrados.map((p) => (
            <li key={p.id}>
              {p.nombre} - ${p.precio}
              {p.precio > 500 && <span className="premium"> ¡Producto premium! </span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Catalogo
