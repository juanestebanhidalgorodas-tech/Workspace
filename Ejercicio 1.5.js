let x = "Estoy fuera del bloque";

{
  let y = "Estoy dentro del bloque";
  console.log(x); // Sí se puede imprimir
  console.log(y); // Sí se puede imprimir aquí dentro
}

console.log(x);