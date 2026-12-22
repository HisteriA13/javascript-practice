// pyramid

function pyramid(character, count, inverted) {
  let result = "\n";

  for (let i = 1; i <= count; i++) {
    let row = inverted ? count - i + 1 : i;

    let spaces = " ".repeat(count - row);
    let pattern = character.repeat(2 * row - 1);

    result += spaces + pattern + "\n";
  }

  return result;
}

console.log(pyramid("#", 10, false));

//          #
//         ###
//        #####
//       #######
//      #########
//     ###########
//    #############
//   ###############
//  #################
// ###################

console.log(pyramid("#", 10, true));

// ###################
//  #################
//   ###############
//    #############
//     ###########
//      #########
//       #######
//        #####
//         ###
//          #
