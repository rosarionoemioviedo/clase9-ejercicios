//Ejercicio 2:
//Define dos constantes, RANGO_MINIMO y RANGO_MAXIMO, con
//valores numéricos de tu elección. Pide al usuario que ingrese un
//número y verifica si está dentro del rango definido por las constantes.
const RANGO_MINIMO = 10; // Define el valor mínimo del rango
const RANGO_MAXIMO = 50; // Define el valor máximo del rango
let numeroUsuario = parseFloat(prompt("Ingrese un número entre " + RANGO_MINIMO + " y " + RANGO_MAXIMO + ":")); // Solicita al usuario un número y lo convierte a float

if (numeroUsuario >= RANGO_MINIMO && numeroUsuario <= RANGO_MAXIMO) { // Verifica si el número está dentro
//  del rango 
    console.log("El número " + numeroUsuario + " está fuera del rango.");
} else {
    console.log("El número " + numeroUsuario + " está dentro del rango.");
}   