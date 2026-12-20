// build a new array containing only the words with 4 or more letters

const words = ["cat", "elephant", "dog", "giraffe", "ant"];

let newArray = [];

for (const word of words) {
  if (word.length >= 4) {
    newArray.push(word);
  }
}

console.log(newArray); // [ 'elephant', 'giraffe' ]
