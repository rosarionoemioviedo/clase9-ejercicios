// Ejercicio 1:
//Declara dos variables numéricas numero1 y numero2. Pide al usuario
//que ingrese dos números y muestra cuál es mayor o si son iguales
let numero1 = parseFloat(prompt("Ingrese el primer número:")); // Solicita al usuario el primer número y lo convierte a float
let numero2 = parseFloat(prompt("Ingrese el segundo número:")); // Solicita al usuario el segundo número y lo convierte a float

if (numero1 > numero2) {    // Compara si el primer número es mayor que el segundo      
    console.log("El número mayor es: " + numero1); // Muestra el primer número si es mayor
}   else if (numero2 > numero1) { // Compara si el segundo número es mayor que el primero
    console.log("El número mayor es: " + numero2); // Muestra el segundo número si es mayor
}   else { // Si ninguno de los anteriores es cierto, los números son iguales
    console.log("Ambos números son iguales: " + numero1); // Muestra que ambos números son iguales
}