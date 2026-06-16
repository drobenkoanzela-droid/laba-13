let input = prompt("Скільки вам років?");
let isAdult = Number(input);

if (isAdult >= 18) {
  console.log("Ви досягли повнолітнього віку");
} else {
  console.log("Ви ще надто молоді");
}
