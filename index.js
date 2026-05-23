// pattern print

// *****
// ****
// ***
// **
// *

// or we can do const returnStar = (n) => "*".repeat(n);
// to get n number of star but in interview we need to write loop

// const returnStar = (n) => {
//   let star = "";
//   for (let i = 0; i < n; i++) {
//     star += "*";
//   }
//   return star;
// };

// const starNumber = 5;
// for (let i = starNumber; i > 0; i--) {
//   console.log(returnStar(i));
// }

// *****
//  ****
//   ***
//    **
//     *

// const returnStar = (n) => {
//   let star = "";
//   let numberOfSpace = starNumber - n;
//   for (let i = 0; i < starNumber; i++) {
//     star += numberOfSpace > i ? " " : "*";
//   }
//   return star;
// };

// const starNumber = 5;
// for (let i = starNumber; i > 0; i--) {
//   console.log(returnStar(i));
// }

// *
// **
// ***
// ****
// *****

// const returnStar = (n) => {
//   let star = "";
//   for (let i = 0; i < n; i++) {
//     star += "*";
//   }
//   return star;
// };

// const starNumber = 5;
// for (let i = 1; i <= starNumber; i++) {
//   console.log(returnStar(i));
// }

//     *
//    **
//   ***
//  ****
// *****

// const returnStar = (n) => {
//   let star = "";
//   let numberOfSpace = starNumber - n;
//   for (let i = 0; i < starNumber; i++) {
//     star += numberOfSpace > i ? " " : "*";
//   }
//   return star;
// };

// const starNumber = 5;
// for (let i = 1; i <= starNumber; i++) {
//   console.log(returnStar(i));
// }

// *****    row1
//  ***     row2
//   *      row3

// in this star pattern like when the star count and row count both are not same
// we dont know how many time we have to iterate the row
// but we know the number of star always be in a odd number
// the pattern is like 5 => 3 => 1 decrease by two always
// first is const rows = (starNumber + 1) / 2; and other is const rows = Math.ceil(starNumber / 2)
// in which we will get how many time we have to iterate

// const returnStar = (n) => {
//   let star = "";
//   for (let i = 0; i < starNumber - n; i++) {
//     star += n > i ? " " : "*";
//   }
//   return star;
// };

// const starNumber = 5;
// for (let i = 0; i < (starNumber + 1) / 2; i++) {
//   console.log(returnStar(i));
// }

//   *
//  ***
// *****

// const returnStar = (n) => {
//   let star = "";
//   for (let i = 0; i < starNumber - n; i++) {
//     star += n > i ? " " : "*";
//   }
//   return star;
// };

// const starNumber = 5;
// for (let i = (starNumber + 1) / 2; i >= 0; i--) {
//   console.log(returnStar(i));
// }

//     *
//    **
//   ***
//    **
//     *

// *
// **
// ***
// **
// *

//     *
//    ***
//   *****
//    ***
//     *

//     *
//    ***
//   *****
//    ***
//     *

//   *****
//    ***
//     *
//    ***
//   *****

// *   *
// ** **
// *****
// ** **
// *   *

//   ***   ***
//  ***** *****
// *************
//  ***********
//   *********
//    *******
//     *****
//      ***
//       *

//     *
//    ***
//   *****
//     *
//     *
