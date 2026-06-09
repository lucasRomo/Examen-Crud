import axios from 'axios';
import { type Libro } from '../types/Libro';

const API_URL = "http://localhost:8080/api/libros";

export const libroService = {
  // GET - Traer todos
  obtenerTodos: async () => {
    const respuesta = await axios.get<Libro[]>(API_URL);
    return respuesta.data;
  },

  // POST - Crear uno nuevo
  crear: async (libro: Libro) => {
    const respuesta = await axios.post<Libro>(API_URL, libro);
    return respuesta.data;
  },

  // PUT - Actualizar existente
  actualizar: async (id: number, libro: Libro) => {
    const respuesta = await axios.put<Libro>(`${API_URL}/${id}`, libro);
    return respuesta.data;
  },

  // DELETE - Eliminar
  eliminar: async (id: number) => {
    await axios.delete(`${API_URL}/${id}`);
  }
};