// count how many words have more than three letters

const words = ["apple", "cat", "banana", "dog", "elephant"];

let count = 0;

for (const word of words) {
  if (word.length > 3) {
    count++;
  }
}

console.log(count); // 3
