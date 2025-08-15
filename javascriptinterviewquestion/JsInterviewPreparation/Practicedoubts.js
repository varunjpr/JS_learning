// var a = 5;

// let b = 10;
// b = 30;
// {
//   let b = 30;
// }
// console.log(b);

//
// map

// const nums = [1, 2, 3, 5];
// const val = nums.map((val) => val * 2);
// console.log(val);

// //filter
// const filter = nums.filter((e) => e > 2);
// console.log(filter);

// //reduce
// const reduce = nums.reduce((acc, curr) => (acc = acc + curr), 0);
// console.log(reduce);

//polyfill for map

// Array.prototype.custommap = function (cb) {
//   let temp = [];
//   for (i = 0; i < this.length; i++) {
//     temp.push(cb(this[i], i, this));
//   }
//   return temp;
// };

// const val = [1, 2, 3].custommap((e) => e * 2);
// console.log(val);

// Array.prototype.customfilter = function (cb) {
//   let temp = [];
//   for (i = 0; i > this.length; i++) {
//     if (cb(this[i], i, this)) return temp.push(this[i]);
//   }
// };
// Array.prototype.customreduce = function (cb, initalvalue) {
//   accumulator = initalvalue;

//   for (i = 0; i < this.length; i++) {
//     accumulator = accumulator ? cb(accumulator, this[i], i, this) : this[i];
//   }
//   return accumulator;
// };

//closure
// function createbase(x) {
//   return function (y) {
//     return x + y;
//   };
// }
// var addsix = createbase(6);
// console.log(addsix(10));
// console.log(addsix(27));

//fill once

// function once(func, context) {
//   let ran;

//   return function () {
//     if (func) {
//       ran = func.apply(context || this, arguments);
//       func = null;
//     }
//     return ran;
//   };
// }
// const hello = once(() => console.log("hello"));
// hello();
// hello();

// function closure(val) {
//   let x = 5;
//   return function () {
//     console.log(val);
//     val = 20;
//   };
// }
// const value = closure(5);
// value();
// value();

//currying

// function ab(a) {
//   return function ba(b) {
//     return a + b;
//   };
// }
// console.log(ab(2)(5));

//key in for obj

let user = {
  name: "varun",
  age: 25,
  fullName: {
    first: "puyish",
    last: "aaron",
  },
};
const {
  name: username,
  age,
  fullName: { first: firstName, last },
} = user;
console.log(username, age, firstName, last);
// const {
//   name,
//   age,
//   fullName: { first: rename, last },
// } = user;
// console.log(name, age, rename, last);

//obj
//
// let c = { name: "hello" };

// let d = c;

// d.name = "hi";
// console.log(c); //hi

// let user = {
//   name: "piyus",
//   age: 24,
//   childObj: {
//     newName: "RoadsideCoder",
//     getDetails: () => {
//       console.log(this.name);
//     },
//   },
// };
// console.log(user.childObj.getDetails());

// const addfive = (num) => num + 5;
// const subtract2 = (num) => num - 2;
// const multiply4 = (num) => num * 4;

// const compose =
//   (...fns) =>
//   (value) => {
//     console.log(fns, value);
//     return fns.reduceRight((acc, fn) => fn(acc), value);
//   };

// const evaluate = compose(addfive, subtract2, multiply4);

// console.log(evaluate(5)); // 23

function val(x) {
  let Result = 0;
  if (x === 0) {
    return Result;
  } else {
    Result = x + val(x - 1); // Add the current value of x and
    // return Result;
  }
}
console.log(val(3));
