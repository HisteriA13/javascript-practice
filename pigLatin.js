// pig latin regex translator

function translatePigLatin(str) {
  const regex = /^[aeiou]/i;
  const regex2 = /^([^aeiou]+)([aeiou].*)$/i;

  if (regex.test(str)) {
    return str + "way";
  } else if (regex2.test(str)) {
    return str.replace(regex2, "$2$1ay");
  }
  return str + "ay";
}

console.log(translatePigLatin("algorithm")); // algorithmway
console.log(translatePigLatin("glove")); // oveglay
console.log(translatePigLatin("rhythm")); // rhythmay
