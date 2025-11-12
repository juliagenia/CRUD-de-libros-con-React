import React, { useState, useEffect } from "react";

// Este componente maneja el formulario para agregar o editar libros.
// Recibe por props:
// - libros: lista actual de libros
// - onAgregar: función para agregar un nuevo libro
// - libroEditando: libro que se está editando (o null)
// - onGuardar: función para guardar cambios
// - onCancelar: función para cancelar la edición
function FormularioLibro({ libros, onAgregar, libroEditando, onGuardar, onCancelar }) {
  // Estado local del formulario: contiene los datos del libro actual
  const [formData, setFormData] = useState({
    isbn: "",
    titulo: "",
    autor: "",
    genero: "",
  });

  // Cuando cambia el libro en edición, actualizamos el formulario
  useEffect(() => {
    if (libroEditando) {
      // Si hay un libro en edición, cargamos sus datos
      setFormData(libroEditando);
    } else {
      // Si no hay edición activa, limpiamos el formulario
      setFormData({ isbn: "", titulo: "", autor: "", genero: "" });
    }
  }, [libroEditando]);

  // Maneja los cambios en los inputs del formulario
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Maneja el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validación básica: todos los campos deben estar completos
    if (!formData.isbn || !formData.titulo || !formData.autor || !formData.genero) return;

    if (libroEditando) {
      // Si estamos editando, guardamos los cambios
      onGuardar(formData.isbn, formData);
    } else {
      // Verificamos que el ISBN no esté duplicado usando el estado actual
      const existe = libros.some(libro => libro.isbn === formData.isbn);
      if (existe) {
        alert("ISBN duplicado");
        return;
      }

      // Si no está duplicado, agregamos el nuevo libro
      onAgregar(formData);
    }

    // Limpiamos el formulario después de agregar o editar
    setFormData({ isbn: "", titulo: "", autor: "", genero: "" });
  };

  return (
    // Contenedor visual del formulario con fondo cálido, borde suave y sombra
    <div className="bg-yellow-50 border border-yellow-300 rounded-lg shadow-md p-6">
      {/* Título del formulario con estilo artesanal */}
      <h2 className="text-xl font-bold text-yellow-800 mb-4">
        {libroEditando ? "Editar Libro" : "Agregar Nuevo Libro"}
      </h2>

      {/* Formulario con separación entre campos */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Campo ISBN: deshabilitado si estamos editando */}
        <input
          name="isbn"
          value={formData.isbn}
          onChange={handleChange}
          placeholder="ISBN"
          disabled={!!libroEditando}
          className="w-full p-2 border border-yellow-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-600 bg-white"
        />

        {/* Campo Título */}
        <input
          name="titulo"
          value={formData.titulo}
          onChange={handleChange}
          placeholder="Título"
          className="w-full p-2 border border-yellow-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-600 bg-white"
        />

        {/* Campo Autor */}
        <input
          name="autor"
          value={formData.autor}
          onChange={handleChange}
          placeholder="Autor"
          className="w-full p-2 border border-yellow-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-600 bg-white"
        />

        {/* Campo Género */}
        <input
          name="genero"
          value={formData.genero}
          onChange={handleChange}
          placeholder="Género"
          className="w-full p-2 border border-yellow-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-600 bg-white"
        />

        {/* Botones de acción: agregar/guardar y cancelar edición */}
        <div className="flex gap-2 mt-4">
          {/* Botón principal: cambia según el modo */}
          <button
            type="submit"
            className="px-4 py-2 text-white bg-yellow-700 rounded hover:bg-yellow-800 transition-colors duration-200"
          >
            {libroEditando ? "Guardar Cambios" : "Agregar Libro"}
          </button>

          {/* Botón para cancelar edición */}
          {libroEditando && (
            <button
              type="button"
              onClick={onCancelar}
              className="px-4 py-2 text-white bg-gray-500 rounded hover:bg-gray-600 transition-colors duration-200"
            >
              Cancelar Edición
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default FormularioLibro;