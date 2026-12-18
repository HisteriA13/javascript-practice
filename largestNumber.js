// find the largest number
// do not use Math.max()

const numbers = [4, 9, 2, 7, 5];

let largest = null;

for (const num of numbers) {
  if (largest === null || largest < num) {
    largest = num;
  }
}

console.log(largest); // 9
