// range of numbers

function rangeOfNumbers(startNum, endNum) {
  let result = [];

  if (startNum < endNum) {
    result = rangeOfNumbers(startNum + 1, endNum);
    result.unshift(startNum);
  } else if (startNum === endNum) {
    return [startNum];
  } else {
    return [];
  }
  return result;
}

console.log(rangeOfNumbers(1, 5)); // [ 1, 2, 3, 4, 5 ]
console.log(rangeOfNumbers(2, 8)); // [ 2, 3, 4, 5, 6, 7, 8 ]
