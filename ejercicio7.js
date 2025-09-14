//Ejercicio 7:
//Pide al usuario que ingrese su peso en kilogramos y conviértelo a
//libras. Muestra el resultado con un mensaje. (Averigua como pasar de
//kg a libras, Pista: 2.20462)

const FACTOR_CONVERSION = 2.20462; // Factor de conversión de kilogramos a libras
let pesoKg = parseFloat(prompt("Por favor, ingrese su peso en kilogramos:"));
// Solicita al usuario que ingrese su peso en kilogramos y lo convierte a un número decimal 
let pesoLibras = pesoKg * FACTOR_CONVERSION; // Convierte el peso a libras utilizando el factor de conversión
console.log("Tu peso en libras es: " + pesoLibras.toFixed(2) + " lbs.");
// Muestra el resultado con dos decimales