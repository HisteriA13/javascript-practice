// truncated string

function truncatedString(str, num) {
  if (str.length > num) {
    return str.slice(0, num) + "...";
  }
  return null;
}

console.log(truncatedString("Something", 4));
