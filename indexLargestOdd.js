// find the index of the largest odd number

const numbers = [6, 13, 4, 17, 8, 11];

let largest = null;
let largersIndex = null;

for (let i = 0; i < numbers.length; i++) {
  //do not use numbers[i] % 2 === 1
  if (numbers[i] % 2 !== 0 && (largest === null || numbers[i] > largest)) {
    largest = numbers[i];
    largersIndex = i;
  }
}

console.log(largersIndex); // 3
