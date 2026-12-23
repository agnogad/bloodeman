// Bloodeman example: constructors, prototypes, arrays and JSON.
function Point(x, y) {
  this.x = x;
  this.y = y;
}
Point.prototype.distance = function () {
  return Math.sqrt(this.x * this.x + this.y * this.y);
};

const p = new Point(3, 4);
console.log("distance =", p.distance(), "is Point:", p instanceof Point);

const nums = [5, 3, 8, 1, 9, 2];
const doubled = nums.filter(n => n % 2 === 1).map(n => n * 2);
console.log("odds doubled:", doubled, "sum:", doubled.reduce((a, b) => a + b, 0));
console.log("sorted:", nums.slice().sort((a, b) => a - b));

const data = JSON.parse('{"team":"lucid","members":3,"ok":true}');
console.log("json:", JSON.stringify(data));
