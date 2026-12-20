// if statement
if (job === "Software Developer") {
  console.log("Writes code");
} else if (job === "Designer") {
  console.log("Makes UI documents");
} else if (job === "Cloud Engineer") {
  console.log("Menages and deploys cloud resources");
} else {
  console.log("Works directly with the customers");
}

// switch works with ===
switch (job) {
  case "Software Developer":
    console.log("Writes code");
    break;
  case "Designer":
    console.log("Makes UI documents");
    break;
  case "Cloud Engineer":
    console.log("Menages and deploys cloud resources");
    break;
  default:
    console.log("Works directly with the customers");
}
