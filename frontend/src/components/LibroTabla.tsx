import type { Libro } from '../types/Libro';

interface LibroTablaProps {
  libros: Libro[];
  manejarEliminar: (id: number) => Promise<void>;
  prepararEditar: (libro: Libro) => void;
}

export function LibroTabla({ libros, manejarEliminar, prepararEditar }: LibroTablaProps) {
  return (
    <table border={1} cellPadding={10} style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
      <thead>
        <tr style={{ backgroundColor: '#f2f2f2' }}>
          <th>ID</th>
          <th>Título</th>
          <th>Autor</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Publicación</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {libros.length === 0 ? (
          <tr>
            <td colSpan={7} style={{ textAlign: 'center' }}>No hay libros cargados.</td>
          </tr>
        ) : (
          libros.map((libro) => (
            <tr key={libro.id}>
              <td>{libro.id}</td>
              <td>{libro.titulo}</td>
              <td>{libro.autor}</td>
              <td>${libro.precio}</td>
              <td>{libro.stock} u.</td>
              <td>{libro.fechaPublicacion}</td>
              <td>
                <button 
                  onClick={() => libro.id && manejarEliminar(libro.id)} 
                  style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer', borderRadius: '4px' }}
                >
                  Eliminar
                </button>
                <button 
                  onClick={() => prepararEditar(libro)}
                  style={{ backgroundColor: '#31a6ff', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer', borderRadius: '4px', margin: '5px' }}
                > 
                  Editar
                </button>        
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}