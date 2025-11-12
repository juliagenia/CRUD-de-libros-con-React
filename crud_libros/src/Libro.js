// Esta clase representa un libro y maneja toda la lógica de almacenamiento local.
// Se usa como una especie de "modelo" para centralizar las operaciones CRUD.

export default class Libro {
  // Lista estática que contiene todos los libros cargados desde localStorage.
  // Si no hay nada guardado, arranca con un array vacío.
  static items = JSON.parse(localStorage.getItem("libros")) || [];

  // Constructor: define cómo se estructura un libro nuevo
  constructor(isbn, titulo, autor, genero) {
    this.isbn = isbn;
    this.titulo = titulo;
    this.autor = autor;
    this.genero = genero;
  }

  // Guarda la lista actualizada de libros en localStorage
  static save() {
    localStorage.setItem("libros", JSON.stringify(Libro.items));
  }

  // Crea un nuevo libro, lo agrega a la lista y lo guarda
  static crear(isbn, titulo, autor, genero) {
    const nuevoLibro = new Libro(isbn, titulo, autor, genero);
    Libro.items.push(nuevoLibro);
    Libro.save(); // Persistimos los cambios
  }

  // Elimina un libro según su ISBN (clave única)
  static eliminar(isbn) {
    Libro.items = Libro.items.filter(libro => libro.isbn !== isbn);
    Libro.save(); // Guardamos la lista actualizada
  }

  // Actualiza los datos de un libro existente
  static actualizar(isbn, nuevosDatos) {
    const libro = Libro.items.find(libro => libro.isbn === isbn);
    if (libro) {
      // Mezclamos los nuevos datos con el libro original
      Object.assign(libro, nuevosDatos);
      Libro.save(); // Guardamos los cambios
    }
  }
}