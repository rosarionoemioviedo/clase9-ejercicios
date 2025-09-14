//Ejercicio 6:
//Pide al usuario que ingrese su edad y verifica si es mayor o menor de
//edad. Muestra un mensaje personalizado según el caso.
let edad = parseInt(prompt("Por favor, ingrese su edad:"));

if (edad >= 18) {
  console.log("Tenés " + edad + " años. Sos mayor de edad.");// Muestra mensaje si es mayor de edad
} else {
  console.log("Tenés " + edad + " años. Sos menor de edad.");// Muestra mensaje si es menor de edad
}