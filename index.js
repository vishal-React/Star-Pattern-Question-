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

// const starNumber = 7;
// for (let i = 0; i < (starNumber + 1) / 2; i++) {
//   console.log(returnStar(i));
// }

//   *
//  ***
// *****

// const cols = 5;
// const returnStar = (n) => {
//   let star = "";
//   const numberOfSpace = cols - n;
//   for (let i = 0; i < n; i++) {
//     star += numberOfSpace > i ? " " : "*";
//   }
//   return star;
// };

// for (let i = (cols + 1) / 2; i <= cols; i++) {
//   console.log(returnStar(i));
// }

//     *
//    **
//   ***
//    **
//     *

// in this pattern there is 3 col and 5 rows we can solve with cols only

// const cols = 3;

// const returnStar = (n) => {
//   let star = "";

//   for (let i = 0; i < cols; i++) {
//     star += cols - n > i ? " " : "*";
//   }
//   return star;
// };

// for (let i = 1; i <= cols; i++) {
//   console.log(returnStar(i));
// }

// for (let i = cols - 1; i > 0; i--) {
//   console.log(returnStar(i));
// }

// *
// **
// ***
// **
// *

// const cols = 3;

// const returnStar = (n) => {
//   let star = "";
//   for (let i = 0; i < n; i++) {
//     star += "*";
//   }
//   return star;
// };

// for (let i = 1; i <= cols; i++) {
//   console.log(returnStar(i));
// }

// for (let i = cols - 1; i > 0; i--) {
//   console.log(returnStar(i));
// }

//     *
//    ***
//   *****
//    ***
//     *

// const cols = 9;

// const returnStar = (n) => {
//   let star = "";
//   let space = cols - n;
//   for (let i = 0; i < n; i++) {
//     star += space > i ? " " : "*";
//   }
//   return star;
// };

// for (let i = (cols + 1) / 2; i <= cols; i++) {
//   console.log(returnStar(i));
// }

// for (let i = cols - 1; i >= (cols + 1) / 2; i--) {
//   console.log(returnStar(i));
// }

//   *****
//    ***
//     *
//    ***
//   *****

// const cols = 9;

// const returnStar = (n) => {
//   let star = "";
//   let space = cols - n;
//   for (let i = 0; i < n; i++) {
//     star += space > i ? " " : "*";
//   }
//   return star;
// };

// for (let i = cols; i >= (cols + 1) / 2; i--) {
//   console.log(returnStar(i));
// }

// for (let i = (cols + 1) / 2 + 1; i <= cols; i++) {
//   console.log(returnStar(i));
// }

// *   *
// ** **
// *****
// ** **
// *   *

// const cols = 5;

// const returnStar = (n) => {
//   let star = "";
//   const t = cols - n;
//   for (let i = 0; i < cols; i++) {
//     star += n > i || t <= i ? "*" : " ";
//   }
//   return star;
// };

// for (let i = 1; i <= (cols + 1) / 2; i++) {
//   console.log(returnStar(i));
// }

// for (let i = (cols + 1) / 2 - 1; i > 0; i--) {
//   console.log(returnStar(i));
// }

//  * *
// *****
//  ***
//   *

//  ** **
// *******
//  *****
//   ***
//    *

//    *** ***
//   *********
//    *******
//     *****
//      ***
//       *

//    *** ***
//   **** ****
//  ***********
//   *********
//    *******
//     *****
//      ***
//       *

//   ***   ***
//  ***** *****
// *************
//  ***********
//   *********
//    *******
//     *****
//      ***
//       *
// const cols = 13;

// const returnStar = (n) => {
//   let star = "";

//   for (let i = 0; i < n; i++) {
//     star += cols - n > i ? " " : "*";
//   }
//   return star;
// };

// for (let i = cols; i >= (cols + 1) / 2; i--) {
//   console.log(returnStar(i));
// }

//     *
//    ***
//   *****
//     *
//     *
