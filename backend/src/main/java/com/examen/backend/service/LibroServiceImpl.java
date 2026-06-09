package com.examen.backend.service;

import com.examen.backend.model.Libro;
import com.examen.backend.repository.LibroRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class LibroServiceImpl implements LibroService {

    @Autowired
    private LibroRepository libroRepository; 

    @Override
    public List<Libro> listarLibros() {
        return libroRepository.findAll();
    }

    @Override
    public Libro buscarPorId(Long id) {
        return libroRepository.findById(id).orElse(null);
    }

    @Override
    public Libro guardarLibro(Libro libro) {
        return libroRepository.save(libro); 
    }

    @Override
    public Libro actualizarLibro(Long id, Libro libroActualizado) {
        Libro libroExistente = libroRepository.findById(id).orElse(null);
        
        if (libroExistente != null) {
            libroExistente.setTitulo(libroActualizado.getTitulo());
            libroExistente.setAutor(libroActualizado.getAutor());
            libroExistente.setPrecio(libroActualizado.getPrecio());
            libroExistente.setStock(libroActualizado.getStock());
            libroExistente.setFechaPublicacion(libroActualizado.getFechaPublicacion());
            
            return libroRepository.save(libroExistente); 
        }
        return null;
    }

    @Override
    public void eliminarLibro(Long id) {
        libroRepository.deleteById(id);
    }
}