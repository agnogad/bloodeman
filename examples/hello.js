// Bloodeman example: basic values, templates and control flow.
const name = "Blood";
console.log(`Hello, ${name}!`);

let total = 0;
for (let i = 1; i <= 10; i++) {
  total += i;
}
console.log("sum 1..10 =", total);

function fib(n) {
  if (n < 2) return n;
  return fib(n - 1) + fib(n - 2);
}
console.log("fib(15) =", fib(15));
