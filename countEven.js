// count how many numbers are even

const numbers = [2, 5, 8, 3, 6];

let counter = null;

for (const num of numbers) {
  if (num % 2 === 0) {
    counter++;
  }
}

console.log(counter); // 3
