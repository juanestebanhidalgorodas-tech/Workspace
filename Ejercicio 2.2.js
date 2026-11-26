let num1 = 10;
let num2 = 15;

console.log("== :", num1 == num2);
console.log("=== :", num1 === num2);
console.log("!= :", num1 != num2);
console.log("!== :", num1 !== num2);
console.log("> :", num1 > num2);
console.log("< :", num1 < num2);
console.log(">= :", num1 >= num2);
console.log("<= :", num1 <= num2);

console.log("5 == '5':", 5 == "5"); // true, solo compara el valor
console.log("5 === '5':", 5 === "5"); // false, compara valor y tipo
// Diferencia: == ignora el tipo, === exige mismo valor y mismo tipo