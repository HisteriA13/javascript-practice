// find the smallest number
// do not use Math.min()

const numbers = [7, 3, 11, 2, 9];

let smallest = null;

for (const num of numbers) {
  if (smallest === null || smallest > num) {
    smallest = num;
  }
}

console.log(smallest); // 2
