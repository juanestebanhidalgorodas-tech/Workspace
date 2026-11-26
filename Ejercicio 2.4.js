let contador = 10;

console.log("Post-incremento:", contador++); // Imprime 10 y luego sube a 11
console.log("Valor ahora:", contador); // 11

console.log("Pre-incremento:", ++contador); // Sube primero a 12 y luego imprime 12

console.log("Post-decremento:", contador--); // Imprime 12 y luego baja a 11
console.log("Valor ahora:", contador); // 11

console.log("Pre-decremento:", --contador); // Baja primero a 10 y luego imprime 10

// Diferencia: con ++ al final primero muestra y luego cambia,
// con ++ al inicio primero cambia y luego muestra.