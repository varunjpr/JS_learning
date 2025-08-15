//rec func 3 -> 6 (3+2+1)

// function val(x){
//     let Result = 0;
//     if(x === 0 ){
//         return Result
//     }
//     else{
//       Result = x + val(x - 1); // Add the current value of x and
//         return Result;
//     }
// }
// console.log(val(3))

//nonrepeatchar

// var val = {};
// const arr = ["a", "b", "a", "e", "d", "b"];
// for (let x of arr) {
//   val[x] = (val[x] || 0) + 1;
// }
// console.log(val);
// function x() {
//   let vals = "";
//   for (let x of arr) {
//     if (val[x] === 1) {
//       vals += x;
//     }
//   }
//   return vals;
// }

const array = ["a", "B", "c", "d", "a", "b"];
let result = {};
for (i = 0; i < array.length; i++) {
  console.log(result);
  result[array[i]] = (result[array[i]] || 0) + 1;
}
console.log(result);

// console.log(x()); //ed

// console.log("Try programiz.pro");
// console.log(1)
// setTimeout(function(){console.log(2)},1000)
// setTimeout(function(){console.log(3)},0)
// console.log(4)

// function x() {
//   setTimeout(function () {
//     console.log(i);
//   }, 1000);
//   var i = 1;
// }
// x();

//10,11,12
// var createCounter = function(n) {
//   return function() {
//       console.log(n)
//       return n++
//   };
// };

// const counter = createCounter(10)
// counter() // 10
// counter() // 11
// counter() // 12

// //map prototype
// Array.prototype.custommap = function (cb) {
//   let temp = [];
//   for (i = 0; i < this.length; i++) {
//     temp.push(cb(this[i], i, this));
//   }
//   return temp;
// };

// const arr = [1, 2, 3].custommap((e) => e * 2);
// console.log(arr);

// Array.prototype.customfilter = function (cb) {
//   let temp = [];
//   for (i = 0; i < this.length; i++) {
//     if (cb(this[i], i, this)) {
//       temp.push(this[i]);
//     }
//   }
//   return temp;
// };
// const arr = [1, 2, 3].customfilter((e) => e > 2);
// console.log(arr);

//infinite curr
// add(2)(3)(4)(5)...

// function add(a) {
//   return function (b) {
//     if (b) return add(a + b);
//     return a;
//   };
// }
// console.log(add(4)(2)(2)());

//reverse each word in an string
// const revarr = "reverse a word";

// const revrstr = revarr.split(" ").map((e) => e.split("").reverse().join(""));

// console.log(revrstr.join(" "));

//reverse a string without built in fun

// let string = "abcde";
// let expectedstr = "";
// for (i = string.length - 1; i >= 0; i--) {
//   expectedstr = expectedstr + string[i];
// }
// console.log(string.length, expectedstr);
