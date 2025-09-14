//Ejercicio 9:
//Define una constante PI con el valor de pi (3.14159). Pide al usuario
//que ingrese el radio de un círculo y calcula su área y perímetro
//utilizando la constante PI.

const PI = 3.14159; // Definimos la constante PI
let radio = parseFloat(prompt("Ingrese el radio del círculo:")); // Pedimos al usuario que ingrese el radio y lo convertimos a float

let area = PI * Math.pow(radio, 2); // Calculamos el área del círculo
let perimetro = 2 * PI * radio; // Calculamos el perímetro del círculo  
console.log("El área del círculo es: " + area.toFixed(2)); // Mostramos el área con dos decimales
console.log("El perímetro del círculo es: " + perimetro.toFixed(2)); // Mostramos el perímetro con dos decimales
// Usamos toFixed(2) para limitar el resultado a dos decimales
// Math.pow(radio, 2) se usa para elevar el radio al cuadrado   