// find the indexes of the two numbers that add up to the target

const numbers = [3, 8, 4, 11];
const target = 12;
let indexes;

for (let i = 0; i < numbers.length; i++) {
  for (let j = i + 1; j < numbers.length; j++) {
    if (numbers[i] + numbers[j] === target) {
      indexes = [i, j];
    }
  }
}

console.log(indexes); // [1, 2]
