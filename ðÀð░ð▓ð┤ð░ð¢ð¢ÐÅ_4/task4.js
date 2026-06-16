let a = Number(prompt("Введіть сторону a:"));
let b = Number(prompt("Введіть сторону b:"));
let c = Number(prompt("Введіть сторону c:"));

// перевірка коректності даних
if (
  isNaN(a) || isNaN(b) || isNaN(c) ||
  a <= 0 || b <= 0 || c <= 0 ||
  a + b <= c || a + c <= b || b + c <= a
) {
  console.log("Incorrect data");
} else {
  // a) площа за формулою Герона
  let s = (a + b + c) / 2;
  let area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
  console.log("Площа трикутника: " + area.toFixed(3));

  // b) перевірка чи трикутник прямокутний
  let sides = [a, b, c].sort((x, y) => x - y);
  let isRight = Math.round(sides[0] ** 2 + sides[1] ** 2) === Math.round(sides[2] ** 2);

  if (isRight) {
    console.log("Трикутник є прямокутним");
  } else {
    console.log("Трикутник не є прямокутним");
  }
}
