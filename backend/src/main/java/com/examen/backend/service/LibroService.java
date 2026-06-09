package com.examen.backend.service;

import com.examen.backend.model.Libro;
import java.util.List;

public interface LibroService {
    List<Libro> listarLibros();
    Libro buscarPorId(Long id);
    Libro guardarLibro(Libro libro);
    Libro actualizarLibro(Long id, Libro libro);
    void eliminarLibro(Long id);
}