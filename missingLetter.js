// missing letter

function missingLetter(str) {
  for (let i = str.charCodeAt(0); i <= str.charCodeAt(str.length - 1); i++) {
    let letter = String.fromCharCode(i);

    if (str.indexOf(letter) === -1) {
      return letter;
    }
  }
  return undefined;
}

console.log(missingLetter("abcdf")); // e
