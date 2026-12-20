// find the largest number that is less than 15

const numbers = [6, 12, 3, 18, 7];

let largest = null;

for (const num of numbers) {
  if ((largest === null || num > largest) && num < 15) {
    largest = num;
  }
}

console.log(largest); // 12
