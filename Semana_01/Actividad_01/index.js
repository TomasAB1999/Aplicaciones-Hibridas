const Alumno =require('./Alumno.js');

let nombre = "Jonathan";

const alumno1 = new Alumno (nombre, "Ruiz", 27, "DW");

// Probar modificarEdad
alumno1.modificarEdad(35);
console.log("Edad modificada:", alumno1.edad);

// Probar obtenerDatos
console.log("Datos del alumno:", alumno1.obtenerDatos());

// Probar obtenerCarrera
console.log("Carrera:", alumno1.obtenerCarrera());

// Probar agregarMateria
alumno1.agregarMateria("Aplicaciones Híbridas");
alumno1.agregarMateria("Internet de las Cosas");
alumno1.agregarMateria("Proyecto Final");
alumno1.agregarMateria("Ética y Deontología Profesional");
alumno1.agregarMateria("Portales y Comercio Electrónico");
alumno1.agregarMateria("Clientes Web Mobile");

// Probar mostrarMaterias
console.log("Materias:");
alumno1.mostrarMaterias();