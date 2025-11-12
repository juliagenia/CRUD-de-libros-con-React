import React from "react";

// Este componente muestra la tabla de libros.
// Recibe por props:
// - libros: lista actual de libros
// - onEliminar: función para eliminar un libro
// - onEditar: función para iniciar la edición de un libro
function TablaLibros({ libros, onEliminar, onEditar }) {
  // Si no hay libros, mostramos un mensaje visualmente cálido
  if (libros.length === 0) {
    return (
      <p className="mt-4 text-center italic text-yellow-800 bg-yellow-50 p-3 rounded shadow-sm">
        No hay libros en la biblioteca. Agregá el primero para comenzar.
      </p>
    );
  }

  return (
    // Contenedor con scroll horizontal, borde cálido y sombra suave
    <div className="overflow-x-auto mt-6 rounded-lg border border-yellow-400 shadow-md">
      <table className="min-w-full bg-white text-sm">
        {/* Encabezado con fondo claro y texto destacado */}
        <thead className="bg-yellow-100 text-yellow-800">
          <tr>
            <th className="px-4 py-2 text-left">ISBN</th>
            <th className="px-4 py-2 text-left">Título</th>
            <th className="px-4 py-2 text-left">Autor</th>
            <th className="px-4 py-2 text-left">Género</th>
            <th className="px-4 py-2 text-left">Acciones</th>
          </tr>
        </thead>

        {/* Cuerpo de la tabla: se mapea cada libro en una fila */}
        <tbody>
          {libros.map((libro) => (
            <tr
              key={libro.isbn}
              className="border-t hover:bg-yellow-50 transition-colors duration-200"
            >
              {/* Datos del libro */}
              <td className="px-4 py-2">{libro.isbn}</td>
              <td className="px-4 py-2">{libro.titulo}</td>
              <td className="px-4 py-2">{libro.autor}</td>
              <td className="px-4 py-2">{libro.genero}</td>

              {/* Botones de acción: Editar y Eliminar */}
              <td className="px-4 py-2 flex gap-2">
                {/* Botón para editar con estilo cálido */}
                <button
                  onClick={() => onEditar(libro)}
                  className="px-3 py-1 text-sm font-medium text-white bg-yellow-700 rounded hover:bg-yellow-800 transition-colors duration-200"
                >
                  Editar
                </button>

                {/* Botón para eliminar con estilo de advertencia */}
                <button
                  onClick={() => onEliminar(libro.isbn)}
                  className="px-3 py-1 text-sm font-medium text-white bg-red-500 rounded hover:bg-red-600 transition-colors duration-200"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaLibros;