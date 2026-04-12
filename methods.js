// Fylltu inn kóðann sjálf/ur þar sem stendur TODO

// -----------------------------------
// Grunnatriði
// -----------------------------------
const fruits = ["apple", "banana", "orange"];

console.log(fruits[0]); // "apple"
console.log(fruits.length); // 3

// -----------------------------------
// push()
// -----------------------------------
const cart = ["mouse", "keyboard"];

// 1. Bættu "monitor" aftan á arrayið
// 2. Bættu svo líka "cable" og "adapter" við
// 3. Prentaðu út cart
cart.push("monitor");
console.log(cart);
cart.push("cable", "adapter");
console.log(cart);
// TODO

// -----------------------------------
// pop()
// -----------------------------------
const queue = ["Anna", "Bjarni", "Dóra"];

// 1. Taktu síðasta nafnið úr queue og geymdu í breytu
// 2. Prentaðu út breytuna
// 3. Prentaðu út queue eftir breytinguna
let last = queue.pop();
console.log(last);
console.log(queue);
// TODO

// -----------------------------------
// shift()
// -----------------------------------
const line = ["fyrstur", "annar", "þriðji"];

// 1. Taktu fyrsta stakið úr line
// 2. Prentaðu út hvaða stak fór út
// 3. Prentaðu út line eftir breytinguna
let first = line.shift();
console.log(first);
console.log(line);
// TODO

// -----------------------------------
// unshift()
// -----------------------------------
const scores = [20, 30, 40];

// 1. Bættu 10 fremst í arrayið
// 2. Bættu svo 0 líka fremst
// 3. Prentaðu út scores
console.log(scores);
scores.unshift(10);
console.log(scores);
scores.unshift(0);
console.log(scores);
// TODO

// -----------------------------------
// includes()
// -----------------------------------
const colors = ["red", "green", "blue"];

// 1. Athugaðu hvort "green" sé í arrayinu
// 2. Athugaðu hvort "yellow" sé í arrayinu
// 3. Prentaðu út bæði svörin
let isGreen = colors.includes("green");
let isYellow = colors.includes("yellow");
console.log(isGreen);
console.log(isYellow);
// TODO

// -----------------------------------
// indexOf()
// -----------------------------------
const letters = ["a", "b", "c", "d"];

// 1. Finndu index fyrir "c"
// 2. Finndu index fyrir "z"
// 3. Prentaðu út bæði svörin
let whereIsC = letters.indexOf("c");
let whereIsZ = letters.indexOf("z");
console.log(whereIsC);
console.log(whereIsZ);
// TODO

// -----------------------------------
// find() með strengjum
// -----------------------------------
const users = ["Danni", "Jón", "Kinga", "Agnar"];

// 1. Finndu user sem heitir "Kinga"
// 2. Prentaðu út userinn
let whereIsKinga = users.find((e) => e === "Kinga");
console.log(whereIsKinga);
// TODO

// -----------------------------------
// findIndex() með strengjum
// -----------------------------------
const names = ["Aron", "Eva", "Klara", "Björk"];

// 1. Finndu index á "Klara"
// 2. Finndu index á "Óli"
// 3. Prentaðu út bæði svörin
let findKlara = names.findIndex((e) => e === "Klara");
let findOli = names.findIndex((e) => e === "Óli");
console.log(findKlara);
console.log(findOli);
// TODO

// -----------------------------------
// some()
// -----------------------------------
const ages = [12, 15, 19, 11];

// 1. Athugaðu hvort einhver sé 18 ára eða eldri
// 2. Athugaðu hvort einhver sé yngri en 10
// 3. Prentaðu út bæði svörin
let isAdult = ages.some((age) => age >= 18);
let isUser10 = ages.some((age) => age < 10);
console.log(isAdult);
console.log(isUser10);
// TODO

// -----------------------------------
// every()
// -----------------------------------
const grades = [7, 8, 9, 10];

// 1. Athugaðu hvort allar einkunnir séu 5 eða hærri
// 2. Athugaðu hvort allar einkunnir séu 9 eða hærri
// 3. Prentaðu út bæði svörin
let isGradeAbove5 = grades.every((grade) => grade >= 5);
let isGradeAbove9 = grades.every((grade) => grade >= 9);
console.log(isGradeAbove5);
console.log(isGradeAbove9);
// TODO

// -----------------------------------
// forEach()
// -----------------------------------
const cities = ["Reykjavík", "Akureyri", "Selfoss"];

// 1. Notaðu forEach til að prenta út:
//    0: Reykjavík
//    1: Akureyri
//    2: Selfoss
//cities.forEach((city, index) => console.log(`${index}: ${city}`));
cities.forEach(toUppercase);
function printCity(city) {
  console.log(city);
}

function toUppercase(city) {
  let uppercaseCity = city.toUpperCase();
  console.log(uppercaseCity);
}
// TODO

// -----------------------------------
// map()
// -----------------------------------
const prices = [1000, 2000, 3000];

// 1. Búðu til nýtt array með 25% VSK
// 2. Búðu til nýtt array með strengjum: "1000 kr", "2000 kr", ...
// 3. Prentaðu út bæði arrayin
let vskPrices = prices.map((price) => `${price * 1.25} kr`);
let priceToKr = prices.map((price) => `${price} kr`);
console.log(vskPrices);
console.log(priceToKr);
console.log(prices);
// TODO

// -----------------------------------
// filter()
// -----------------------------------
const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

// 1. Búðu til nýtt array með bara sléttum tölum
// 2. Búðu til nýtt array með tölum sem eru stærri en 4
// 3. Prentaðu út bæði arrayin
let evenNumbers = numbers.filter((even) => even % 2 === 0);
let biggerNumber4 = numbers.filter((number) => number > 4);
console.log(evenNumbers);
console.log(biggerNumber4);
// TODO

// -----------------------------------
// reduce()
// -----------------------------------
const values = [10, 20, 30, 40];

// 1. Reiknaðu summu allra talna
// 2. Reiknaðu hversu margar tölur eru í arrayinu með reduce
// 3. Prentaðu út bæði svörin
let getSum = values.reduce((acc, curr) => acc + curr, 0);
let count = values.reduce((acc) => acc + 1, 0);
console.log(getSum);
console.log(count);
// TODO

// -----------------------------------
// slice()
// -----------------------------------
const nums = [10, 20, 30, 40, 50];

// 1. Taktu út fyrstu 2 tölurnar
// 2. Taktu út tölurnar í sætum 2 til 4 (án síðasta indexins)
// 3. Prentaðu út original arrayið til að sýna að það breyttist ekki
console.log(nums.slice(0, 2));
console.log(nums.slice(2, 4));
console.log(nums);
// TODO

// -----------------------------------
// splice()
// -----------------------------------
const fruitList = ["apple", "banana", "orange", "grape"];

// 1. Fjarlægðu "banana"
// 2. Settu "kiwi" í staðinn á sama stað
// 3. Prentaðu út fruitList eftir breytinguna

// TODO

// -----------------------------------
// sort()
// -----------------------------------
const numberList = [4990, 1990, 12990, 6990];

// 1. Raðaðu tölunum frá lægsta til hæsta
// 2. Prentaðu út arrayið
// 3. Raðaðu svo tölunum frá hæsta til lægsta
// 4. Prentaðu út arrayið aftur

// TODO

// -----------------------------------
// join()
// -----------------------------------
const ingredients = ["mjólk", "egg", "smjör"];

// 1. Búðu til streng þar sem innihaldsefni eru aðskilin með " - "
// 2. Búðu til annan streng þar sem þau eru aðskilin með ", "
// 3. Prentaðu út báða strengina

// TODO

// -----------------------------------
// Lokaæfing
// -----------------------------------
const studentNames = ["Jón", "Sara", "Ali", "Eva", "Klara"];

// 1. Notaðu map til að búa til nýtt array með öllum nöfnum í hástöfum
// 2. Notaðu filter til að halda bara nöfnum sem eru lengri en 3 stafir
// 3. Notaðu find til að finna nafnið "Ali"
// 4. Notaðu some til að athuga hvort einhver heiti "Eva"
// 5. Notaðu every til að athuga hvort öll nöfnin séu lengri en 2 stafir
// 6. Notaðu join til að búa til einn streng með öllum nöfnunum, aðskildum með ", "

// TODO
