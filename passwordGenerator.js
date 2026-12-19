// password generator

function generatePassword(number) {
  const signs =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
  let generatedPassword = "";

  for (let i = 0; i < number; i++) {
    let randomNumber = Math.floor(Math.random() * signs.length);
    generatedPassword += signs[randomNumber];
  }

  return generatedPassword;
}

const password = generatePassword(8);

console.log(password); // 2f(tpOHl // 3fEOKhT% // DuiGlb^@
