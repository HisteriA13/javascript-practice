// add together only numbers greater than 4

const numbers = [3, 8, 2, 10, 5];

let result = 0;

for (const num of numbers) {
  if (num > 4) {
    result += num;
  }
}

console.log(result); // 23
