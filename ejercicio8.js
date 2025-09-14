//Ejercicio 8:
//Pide al usuario que ingrese las longitudes de los tres lados de un
//triángulo. Determina y muestra si el triángulo es equilátero, isósceles o
//escaleno. (Investiga sobre los triángulos para determinar la formula)

let lado1 = parseFloat(prompt("Ingresa el primer lado del triángulo:"));
let lado2 = parseFloat(prompt("Ingresa el segundo lado del triángulo:"));
let lado3 = parseFloat(prompt("Ingresa el tercer lado del triángulo:"));

if (lado1 === lado2 && lado2 === lado3) {
  console.log("Es un triángulo equilátero."); // Todos los lados son iguales
} else if (lado1 === lado2 || lado1 === lado3 || lado2 === lado3) {
  console.log("Es un triángulo isósceles."); // Dos lados son iguales
} else {
  console.log("Es un triángulo escaleno."); // Todos los lados son diferentes
}