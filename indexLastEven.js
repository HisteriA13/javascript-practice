// find the index of the last even number

const numbers = [4, 9, 6, 12, 5, 8];

let lastEvenIndex;

for (let i = numbers.length; i >= 0; i--) {
  if (numbers[i] % 2 === 0) {
    lastEvenIndex = i;
    break;
  }
}

console.log(lastEvenIndex);
