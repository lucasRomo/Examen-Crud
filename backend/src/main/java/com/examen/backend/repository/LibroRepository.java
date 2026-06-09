package com.examen.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.examen.backend.model.Libro;

public interface LibroRepository extends JpaRepository<Libro, Long> {
 
}
