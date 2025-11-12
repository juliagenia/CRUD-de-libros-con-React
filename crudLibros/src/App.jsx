import React, { useState, useEffect } from "react";
import FormularioLibro from "../../crud_libros/src/FormularioLibro";
import TablaLibros from "../../crud_libros/src/TablaLibros";
import Libro from "../../crud_libros/src/Libro"; // Importamos la clase que maneja la lógica de almacenamiento

function App() {
  // Estado que contiene la lista de libros (sincronizado con Libro.items)
  const [libros, setLibros] = useState([]);

  // Estado que indica si estamos editando un libro (null si no hay edición activa)
  const [libroEditando, setLibroEditando] = useState(null);

  // Al montar el componente, cargamos los libros desde la clase Libro
  useEffect(() => {
    setLibros(Libro.items); // Cargamos la lista desde el modelo
  }, []);

  // Agrega un nuevo libro usando la clase Libro
  const agregarLibro = (nuevoLibro) => {
    Libro.crear(nuevoLibro.isbn, nuevoLibro.titulo, nuevoLibro.autor, nuevoLibro.genero);
    setLibros([...Libro.items]); // Actualizamos el estado con la lista actualizada
  };

  // Elimina un libro por su ISBN
  const eliminarLibro = (isbn) => {
    Libro.eliminar(isbn);
    setLibros([...Libro.items]); // Actualizamos el estado
  };

  // Inicia la edición de un libro
  const iniciarEdicion = (libro) => {
    setLibroEditando(libro); // Activamos el modo edición
  };

  // Guarda los cambios de un libro editado
  const guardarCambios = (isbn, nuevosDatos) => {
    Libro.actualizar(isbn, nuevosDatos);
    setLibros([...Libro.items]); // Refrescamos la lista
    setLibroEditando(null); // Salimos del modo edición
  };

  // Cancela la edición actual
  const cancelarEdicion = () => {
    setLibroEditando(null); // Limpiamos el estado de edición
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Título principal */}
      <h1 className="text-3xl font-bold text-yellow-800 mb-6 text-center">
        Gestor de Biblioteca Personal
      </h1>

      {/* Formulario para agregar o editar libros */}
      <FormularioLibro
        libros={libros}
        onAgregar={agregarLibro}
        libroEditando={libroEditando}
        onGuardar={guardarCambios}
        onCancelar={cancelarEdicion}
      />

      {/* Tabla que muestra la lista de libros */}
      <TablaLibros
        libros={libros}
        onEliminar={eliminarLibro}
        onEditar={iniciarEdicion}
      />
    </div>
  );
}

export default App;