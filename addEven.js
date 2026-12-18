// add together only the even numbers

const numbers = [3, 8, 5, 12, 7, 10];

let addEven = null;

for (const num of numbers) {
  if (num % 2 === 0) {
    addEven += num;
  }
}

console.log(addEven); // 30
