import React from 'react';
import { type Libro } from '../types/Libro';

interface LibroFormProps {
  nuevoLibro: Libro;
  setNuevoLibro: React.Dispatch<React.SetStateAction<Libro>>;
  manejarEnvio: (e: React.FormEvent) => Promise<void>;
  idEnEdicion: number | null;
}

export function LibroForm({ nuevoLibro, setNuevoLibro, manejarEnvio, idEnEdicion }: LibroFormProps) {
  return (
    <form onSubmit={manejarEnvio} style={{ marginBottom: '30px', display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
      <input 
        type="text" 
        placeholder="Título" 
        value={nuevoLibro.titulo}
        onChange={(e) => setNuevoLibro({ ...nuevoLibro, titulo: e.target.value })}
        required 
        style={{ padding: '8px' }}
      />
      <input 
        type="text" 
        placeholder="Autor" 
        value={nuevoLibro.autor}
        onChange={(e) => setNuevoLibro({ ...nuevoLibro, autor: e.target.value })}
        required 
        style={{ padding: '8px' }}
      />
      <input 
        type="number" 
        placeholder="Precio" 
        value={nuevoLibro.precio || ''}
        onChange={(e) => setNuevoLibro({ ...nuevoLibro, precio: Number(e.target.value) })}
        required 
        style={{ padding: '8px', width: '100px' }}
      />
      <input 
        type="number" 
        placeholder="Stock" 
        value={nuevoLibro.stock || ''}
        onChange={(e) => setNuevoLibro({ ...nuevoLibro, stock: Number(e.target.value) })}
        required 
        style={{ padding: '8px', width: '80px' }}
      />
      <input 
        type="date" 
        value={nuevoLibro.fechaPublicacion}
        onChange={(e) => setNuevoLibro({ ...nuevoLibro, fechaPublicacion: e.target.value })}
        required 
        style={{ padding: '8px' }}
      />
      <button type="submit" style={{ backgroundColor: idEnEdicion ? '#3182ce' : '#4CAF50', color: 'white', border: 'none', padding: '10px 15px', cursor: 'pointer' }}>
        {idEnEdicion ? 'Actualizar Libro' : 'Guardar Libro'}
      </button>
    </form>
  );
}