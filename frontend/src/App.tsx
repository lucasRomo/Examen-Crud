import { useEffect, useState } from 'react';
import { type Libro } from './types/Libro';
import { LibroForm } from './components/LibroForm';
import { LibroTabla } from './components/LibroTabla';
import { libroService } from './services/libroService'; // Importamos tu nuevo servicio

function App() {
  const [libros, setLibros] = useState<Libro[]>([]);
  const [idEnEdicion, setIdEnEdicion] = useState<number | null>(null);
  const [nuevoLibro, setNuevoLibro] = useState<Libro>({
    titulo: '',
    autor: '',
    precio: 0,
    stock: 0,
    fechaPublicacion: ''
  });

  // 1. Obtener todos los libros usando el servicio
  const obtenerLibros = async () => {
    try {
      const datos = await libroService.obtenerTodos();
      setLibros(datos);
    } catch (error) {
      console.error("Error al traer los libros:", error);
    }
  };

  // 2. Procesar el formulario (Crear o Editar) usando el servicio
  const manejarEnvio = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (idEnEdicion) {
        // Usa el PUT del servicio
        await libroService.actualizar(idEnEdicion, nuevoLibro);
      } else {
        // Usa el POST del servicio
        await libroService.crear(nuevoLibro);
      }
      
      // Limpieza y refresco
      obtenerLibros();
      setNuevoLibro({ titulo: '', autor: '', precio: 0, stock: 0, fechaPublicacion: '' });
      setIdEnEdicion(null);
    } catch (error) {
      console.error("Error al procesar el formulario:", error);
    }
  };

  // 3. Eliminar un libro usando el servicio
  const manejarEliminar = async (id: number) => {
    if (window.confirm("¿Estás seguro de que querés eliminar este libro?")) {
      try {
        await libroService.eliminar(id);
        obtenerLibros(); // Refresca la tabla
      } catch (error) {
        console.error("Error al eliminar el libro:", error);
      }
    }
  };

  const prepararEditar = (libro: Libro) => {
    setNuevoLibro(libro);
    setIdEnEdicion(libro.id || null);
  };

  useEffect(() => {
    obtenerLibros();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Gestión de Librería</h1>
      <hr />

      <h2>{idEnEdicion ? 'Editar Libro' : 'Agregar Nuevo Libro'}</h2>
      <LibroForm 
        nuevoLibro={nuevoLibro} 
        setNuevoLibro={setNuevoLibro} 
        manejarEnvio={manejarEnvio} 
        idEnEdicion={idEnEdicion} 
      />

      <h2>Listado de Libros</h2>
      <LibroTabla 
        libros={libros} 
        manejarEliminar={manejarEliminar} 
        prepararEditar={prepararEditar} 
      />
    </div>
  );
}

export default App;