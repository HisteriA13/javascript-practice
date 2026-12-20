// find the index of the largest even number

const numbers = [3, 10, 7, 14, 5, 8];

let largest = null;
let largestIndex = null;

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0 && (largest === null || largest < numbers[i])) {
    largest = numbers[i];
    largestIndex = i;
  }
}

console.log(largestIndex); // 3
