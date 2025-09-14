//Ejercicio 3:
//Declara dos variables booleanas condicion1 y condicion2. Pide al
//usuario que ingrese dos valores booleanos (true o false) y muestra el
//resultado de diversas combinaciones lógicas.
let condicion1 = prompt("Ingresa true o false para la condición 1:") === "true"; 
let condicion2 = prompt("Ingresa true o false para la condición 2:") === "true";
// Solicita al usuario que ingrese dos valores booleanos y los convierte a booleanos

console.log("Condición 1 AND Condición 2: " + (condicion1 && condicion2));
// Muestra el resultado de la operación AND
console.log("Condición 1 OR Condición 2: " + (condicion1 || condicion2));
// Muestra el resultado de la operación OR
console.log("NOT Condición 1: " + (!condicion1));
// Muestra el resultado de la operación NOT en la condición 1
console.log("NOT Condición 2: " + (!condicion2));
// Muestra el resultado de la operación NOT en la condición 2   