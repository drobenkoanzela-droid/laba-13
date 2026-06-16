let input = prompt("Введіть число:");
let num = Number(input);

// a) перевірка чи число парне і додатнє
if (num > 0 && num % 2 === 0) {
  console.log(num + " — парне додатнє число");
} else {
  console.log(num + " — не є парним додатнім числом");
}

// b) перевірка кратності числу 7
if (num % 7 === 0) {
  console.log(num + " — кратне числу 7");
} else {
  console.log(num + " — не кратне числу 7");
}
