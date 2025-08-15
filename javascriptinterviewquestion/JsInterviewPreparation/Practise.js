// document.getElementById("parent").addEventListener("click", () => {
//   console.log("parent clicked");
// });
// document.getElementById("child").addEventListener("click", () => {
//   console.log("child clicked");
// });
// document.getElementById("child1").addEventListener("click", () => {
//   console.log("child1 clicked");
// });

// const addfive = (num) => {
//   return num + 5;
// };

// const subtract2 = (num) => {
//   return num - 2;
// };

// const multiply4 = (num) => {
//   return num * 4;
// };

// const evaluate = compose(addfive, subtract2, multiply4);
// console.log(evaluate(5));
// function compose(...args) {
//   return function (init) {
//     // let result = init;
//     // for (i = args.length - 1; i >= 0; i--) {
//     //   result = args[i](result);
//     // }
//     // return result;
//     return args.reduceRight((acc, curr) => {
//       return curr(acc);
//     }, init);
//   };
// }

//closure

// function xyz() {
//   var name = "varun";
//   function innerscope() {
//     console.log(name);
//   }
//   return innerscope;
// }
// var myfunc = xyz();
// myfunc();

// function addsix(num) {
//   return function (innernum) {
//     console.log(innernum + num);
//   };
// }
// const val = addsix(4);
// val(3);
// val(1);

// function sample(num) {
//   return function (val) {
//     num += val;
//     console.log(num);
//   };
// }
// const sam = sample(12);
// sam(2);
// sam(3);

//polyfill once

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

// const ello = once(() => console.log("el"));
// ello();
// ello();

// let obj = {
//   names: "hi",
// };
// obj["names"] = "ji";
// console.log(obj);

//unique arr

// const arr = ["delhi", "bengluru", "delhi", "punjab"];

// const uniquearr = arr.filter((val, i) => arr.indexOf(val) == i);
// console.log(uniquearr);

// function* simplegenerator() {
//   yield 1;
//   yield 2;
// }
// const generatorobject = simplegenerator();
// const generatorobject2 = simplegenerator();
// console.log(generatorobject.next());
// console.log(generatorobject.next());
// console.log(generatorobject.next());
// console.log(generatorobject2.next());
// console.log(generatorobject2.next());
// console.log(generatorobject2.next());

// const person = {
//   name: "happy",
//   age: 30,
//   address: {
//     city: "delhi",
//     country: "india",
//   },
// };

// shallow copy using object.assign()

// const shallowobj = Object.assign({}, person);
// // const shallowobj = { ...person }; //same as above
// shallowobj.address.city = "tamilnadu";

// console.log(person.address.city); // tamilnadu

// var compose = function (functions) {
//   const arr = [...functions];
//   return function (x) {
//     let result = x;
//     for (let i = arr.length - 1; i >= 0; i--) {
//       result = arr[i](result);
//     }
//     return result;
//   };
// };

// const fn = compose([]);
// console.log(fn(4));

//set modify original val
// const val = new Set([2, 2, 3, 4]);
// val.add([23]);
// const val1 = new Set(val.add(5));
// console.log(val1);

// const promises = new Promise((resolve, reject) => {
//   let success = false;
//   if (success) {
//     resolve("hi");
//   } else {
//     reject("error");
//   }
// });

// promises
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((err) => {
//     console.log(err);
//   })
//   .finally((result) => {
//     console.log(result);
//   });

// reverse a string without builtin funcc

// function reversestr(str) {
//   let reversedstr = "";
//   for (i = str.length - 1; i >= 0; i--) {
//     reversedstr += str[i];
//   }
//   return reversedstr;
// }
// console.log(reversestr("hello"));

// const arr = (arr = [1, 2, 3, 2]) => [...new Set(arr)];
// console.log(arr());
// const obj = [3, 4];
// console.log([1, ...obj]);

// cumulative sum is: Input array => 10, 15, 20, 25, 30. Output array => 10, 25, 45, 70, 100.
//js explore
// const val = [];
// const arr = [10, 15, 20, 25, 30].reduce(
//   (acc, curr) => val.push((acc = acc + curr)),
//   0
// );
// console.log(val);

// const val = [];
// const arr = [10, 15, 20, 25, 30].reduce((acc, curr) => {
//   acc = acc + curr;
//   val.push(acc);
//   return acc;
// }, 0);
// console.log(val);

// const arrcre = Array.from({ length: 5 }, (_, i) => 5 - i);
// console.log(arrcre);
