// email masker

function maskEmail(email) {
  const at = email.indexOf("@");
  const firstPart = email.slice(0, at);
  const secondPart = email.slice(at);
  const stars = "*".repeat(firstPart.length - 2);
  const mask = email[0] + stars + email[firstPart.length - 1] + secondPart;
  return mask;
}

const email = "email_info@test.dev";

console.log(maskEmail(email)); // e********o@test.dev
