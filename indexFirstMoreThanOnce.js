// find the index of the first number that appears more than once

const numbers = [5, 12, 7, 12, 9, 4, 12, 6];

let index = null;
let seenNumbers = new Set();

for (let i = 0; i < numbers.length; i++) {
  if (seenNumbers.has(numbers[i])) {
    index = i;
    break;
  }
  seenNumbers.add(numbers[i]);
}

console.log(index); // 3
