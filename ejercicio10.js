//Ejercicio 10:
//Pide al usuario que ingrese un número del 1 al 7 y muestra el día de la
//semana correspondiente. Si el número no está dentro de ese rango,
//muestra un mensaje de error

let numero = parseInt(prompt("Ingresa un número del 1 al 7:"));
let dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

if (numero >= 1 && numero <= 7) {
  console.log("El día correspondiente es: " + dias[numero - 1]); // Resta 1 para ajustar el índice del array
} else {
  console.log("Error: El número ingresado no está entre 1 y 7."); // Mensaje de error si el número no está en el rango
}   