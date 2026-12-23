// Bloodeman example: exceptions and finally blocks.
function risky(n) {
  if (n < 0) throw new RangeError("negative input");
  try {
    return 10 / n;
  } finally {
    console.log("ran finally for", n);
  }
}

console.log(risky(2));
try {
  risky(-1);
} catch (e) {
  console.log(e.name + ": " + e.message);
}
