//Ejercicio 4:
//Declara una variable nombre y pide al usuario que ingrese su nombre.
//Verifica si el nombre ingresado es igual a tu nombre

let nombre = prompt("¿Cuál es tu nombre?"); // Pedimos el nombre al usuario
const MI_NOMBRE = "Rosario"; // Definimos nuestro nombre para la comparación

if (nombre === MI_NOMBRE) { // Comparamos el nombre ingresado con nuestro nombre    
    console.log("¡Hola, " + MI_NOMBRE + "ese es mi nombre tambièn!"); // Si son iguales, saludamos al usuario
} else {
    console.log("Hola, " + nombre + "."); // Si no son iguales, saludamos con el nombre ingresado
}   
