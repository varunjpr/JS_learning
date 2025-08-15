console.log("hi");

//var,let,const
// var,let,const are keywords tells js youre declaring a variable
// scope - certain region of a program where the defined variable can be recognized beyond that it cannt recognized
// var declarations are function-scoped and can be redeclared and updated.

// let declarations are block-scoped and cannot be redeclared within the same block,
// but they can be updated.

// const declarations are also block-scoped and cannot be redeclared or updated;
// the variable must be initialized at the time of declaration.

// let a = 123;
// {
//   let a = 1231;
//   console.log(a);
// }
// console.log(a);

// (function xyz() {
//   var a = 20;
// })();
// console.log(a);
//TDZ
// the time between the entering of a scope (e.g., the start of a function or block)
//  and the point at which a `let` or `const` variable is initialized
// when we access a block scope variable before decleration and initialization is called
// temporal death zone is that correct in js?
//ReferenceError
// console.log(a);
// let a;
// a = 12;

//Hoisting
// Hoisting is a JavaScript mechanism where variable and function declarations are moved to the top
// of their containing scope (either global or function scope) before code execution.

//Variable Shadowing
// Variable shadowing occurs when a variable declared within a certain scope
// (e.g., a block, function, or inner scope) has the same name as a variable in an outer scope.
// The inner variable "shadows" or "hides" the outer variable within its scope,
//  meaning that the outer variable is inaccessible while the inner variable is in scope.
// let x = 10;

// function example() {
//   let x = 20; // This shadows the outer 'x'
//   console.log(x); // Output: 20
// }

// example();
// console.log(x); // Output: 10

//ILLegal Shadowing
// when you try to shadow a variable declared with
// let or const with a var variable in the same or a nested scope.

// let y = 10;
// function example() {
//   var y = 20; // Illegal shadowing
//   console.log(y);
// }
// example();

// 2.
// Map,filter,reduce

//map - it is used to create new array with exisiting array by applying functions to each elements in array

//prototype map

// Array.prototype.custommap = function (cb) {
//   let temp = [];
//   for (let i = 0; i < this.length; i++) {
//     temp.push(cb(this[i], i, this));
//   }
//   return temp;
// };

// const arr = [1, 2, 3, 4, 5];

// const result = arr.custommap((e) => e * 2);

// console.log(result);

// Array.prototype.customfilter = function (cb) {
//   let temp = [];
//   for (let i = 0; i < this.length; i++) {
//     if (cb(this[i], i, this)) temp.push(this[i]);
//   }
//   return temp;
// };

// const filterarr = [2, 3, 7, 4, 8, 9, 1];

// const filterresult = filterarr.customfilter((e) => e > 5);

// console.log(filterresult);

//reduce

// Array.prototype.customreduce = function (cb, initialval) {
//   accumulator = initialval;

//   for (i = 0; i < this.length; i++) {
//     accumulator = accumulator ? cb(accumulator, this[i], i, this) : this[i];
//   }
//   return accumulator;
// };

// const arrreduce = [1, 2, 3, 4, 5];
// const reduceresult = arrreduce.customreduce(
//   (acc, curr, i) => (acc = acc + curr),
//   0
// );
// console.log(reduceresult);

//functions

// 1.  What is Function Statement ? //function decleration
// A.  A normal function that we create using Naming convention. & By this we can do the Hoisting.
//       For Ex  -  function xyz(){
//                             console.log("Function Statement");
//                        }

// 2.  What is Function Expression ?
// A.  When we assign a function into a variable that is Function Expression. & We can not do Hoisting by this becz it acts like variable.
//       For Ex - var a = function(){
//                             console.log("Function Expression");
//                     }

// 3.  What is Anonymous Function ?
// A.  A Function without the name is known as Anonymous Function. & It is used in a place where function are treated as value.
//       For Ex - function(){
//                      }

// 4.  What is Named Function Expression ?
// A.  A function with a name is known as Named Function Expression.
//       For Ex - var a = function xyx(){
//                             console.log("Names Function Expression");
//                      }

// 5.  Difference b/w Parameters and Arguments ?
// A.  When we creating a function  & put some variabels in this ( ) that is our Parameters.
//        For Ex - function ab( param1, param2 ){
//                               console.log("
//                       }
//        & When we call this function & pass a variabel in this ( ) that is our Arguments
//        For Ex - ab( 4, 5 );

// 6.  What is First Class Function Or First class citizens?
// A.   The Ability of use function as value,
//     Can be passed as an Argument,
//    Can be executed inside a closured function &
//    Can be taken as return form.
//        For Ex - var b = function(param){
//                              return function xyz(){
//                                      console.log(" F C F ");
//                              }
//                      }

//Arrow vs normal func diff

// 1.syntax
// 2. implicitreturn
// 3, argument keyword is accesd in func nt in arrow
//4.this

// var val = {
//   name: "varun",
//   rc1: () => {
//     // var name = "hey";
//     console.log(this.name);
//   },
//   rc2: function () {
//     console.log("welcome2", this.name);
//   },
// };

// var data = val.rc1();
// console.log(data);
// val.rc2();

// closure

// a closure is a feature where an inner function has access to the variables
// of its outer (enclosing) function—even after the outer function has finished executing.
// . function bundled with lexical environment is called closure
// whenever func is returned even if its vanished in execution context but it still remebers the reference it points out
// global,outer
// In closures, values in variable are 'pass by reference' hence there values can be changed, and whenever comes the closure inside closure(multilevel one) we can see the function refers the 'parent' variable

//Closures in JavaScript are functions that retain access to variables from their containing scope even after the parent function has finished executing.

// function find(index) {
//   let a = [];
//   for (let i = 0; i < 5; i++) {
//     a[i] = i * i;
//     console.log("ee", i);
//   }
//   console.log(a[index], "i");
// }
// find(6);

// function find() {
//   let a = [];
//   for (let i = 0; i < 5; i++) {
//     a[i] = i * i;
//   }
//   return function (i) {
//     console.log(a[i]);
//   };
// }

// const closure = find();
// closure(6);

//currying
// Currying is defined as changing a function having multiple arguments into a sequence of functions with a single argument.
// It is a process of converting a function with more arity into a function having less arity.
// The term arity means the number of parameters in a function.

// that transforms the function of multiple arguments into several functions of a single argument ..

// advantages
// It helps us to create a higher-order function
// It reduces the chances of error in our function by dividing it into multiple smaller functions that can handle one responsibility.
// It is very useful in building modular and reusable code
// It helps us to avoid passing the same variable multiple times
// It makes the code more readable

//sum(5)(6)(7)

// function sum(a) {
//   return function (b) {
//     return function (c) {
//       console.log(a + b + c);
//     };
//   };
// }
// sum(5)(6)(7);

//infinite currying

//sum(1)(2)(3)...(n)

// function sum(a) {
//   return function (b) {
//     if (b == null) {
//       console.log(a);
//     } else {
//       return sum(a + b);
//     }
//   };
// }

// sum(2)(3)(2)();

//partial application

// Partial Application is a technique used to fix or ‘partially’ apply some of the arguments of a function,
// creating a new function that expects the remaining arguments.

// function GFG(greeting, name) {
//     return `${greeting}, ${name}!`;
// }
// // Creating a partially applied function
// const greetMorning = GFG.bind(null, 'Good morning');
// console.log(greetMorning('Kumar'));

// function sum(a) {
//   return function (b, c) {
//     return a + b + c;
//   };
// }
// const x = sum(2);
// console.log(x(2, 3));

// example of currying

//dom manipulation
// function updateelement(id) {
//   return function (content) {
//     document.getElementById("#" + id).textContent = content;
//   };
// }
// const x = updateelement("heading");
// console.log(x("hi"));

//curry implement
//convert f(a,b,c) into f(a)(b)(c)

// function curr(func) {
//   return function currfunc(...args) {
//     console.log(...args, "args");
//     if (args.length >= func.length) {
//       return func(...args);
//     } else {
//       return function (next) {
//         console.log(next, "next");

//         return currfunc(...args, next);
//       };
//     }
//   };
// }
// const sum = (a, b, c, d) => a + b + c + d;

// const totalsum = curr(sum);

// console.log(totalsum(1)(2)(3)(4));

//object

// const name = "name";
// const hello = "va";

// const user = {
//   [name]: hello,
// };
// console.log(user); //{name:"va"}

//shallow copy and deep copy

// shallow copy - when one obj hold reference to other obj is called shallow cpy
//deep copy - when we clone the obj into another variable is called deep cpy

//deepcopy or clone
// const obj = Object.assign({}, user);//shallow
// const obj = JSON.parse(JSON.stringify(user));//deep
// {...user}//shallow

//shallow
// const original = {
//   name: "John",
//   address: {
//     city: "New York"
//   }
// };

// const shallowCopy = { ...original }; // or Object.assign({}, original)

// shallowCopy.name = "Doe";
// shallowCopy.address.city = "Los Angeles";

// console.log(original.name);        // "John" (not affected)
// console.log(original.address.city); // "Los Angeles" (affected!)

//deep

//this
//this will target parent obj
// In JavaScript, this is a special keyword that refers to the context in which a function is executed.
// Global Scope // global context(refer vid add contect instead os scope): this refers to the global object (e.g., window in browsers).
// Function Scope: this depends on how the function is called (global object in non-strict mode, undefined in strict mode, or a specific object if used as a method or with call/apply/bind).
// Method: this refers to the object the method is called on.
// Constructor: this refers to the newly created object.
// Arrow Function: this is lexically inherited from the surrounding scope.
// Event Handlers: this refers to the element that triggered the event.
// Classes: this refers to the instance of the class.
//this never points to func
//arrow func
// Arrow functions have a unique behavior when it comes to the this keyword.
// Unlike regular functions, arrow functions do not have their own this context.
// Instead, they lexically inherit this from the surrounding (enclosing) scope
// where the arrow function is defined. This means that the value of this inside an arrow function
// is determined by where the arrow function is written in the code,
// not by how or where the arrow function is called.

//
// let user = {
//   name: "varun",
//   age: 24,
//   getdetails: function () {
//     const arr = function () {
//       console.log(this); //here this will point global because the way the its called
//     };
//     arr();
//   },
// };
// user.getdetails();

// sol to point it user obj
// let user1 = {
//   name: "varun",
//   age: 24,
//   getdetails: function () {
//     const arr = () => {
//       console.log(this); //here this will point global because the way the its called
//     };
//     arr();
//   },
// };
// user1.getdetails();

// or;

// let user2 = {
//   name: "varun",
//   age: 24,
//   getdetails: function () {
//     const arr = function () {
//       console.log(this); //here this will point global because the way the its called
//     }.bind(this);
//     arr();
//   },
// };
// user2.getdetails();

//here this.name will show empty
// const user = {
//   name: "var",
//   logmsg() {
//     console.log(this.name);
//   },
// };
// setTimeout(user.logmsg, 500);

// // to access it
// setTimeout(function () {
//   user.logmsg();
// }, 500);

//Event

//what is event propagation?
// Event propagation is a mechanism in the DOM where an event triggered on an element can propagate
// (or travel) through multiple levels in the DOM hierarchy.
// There are three phases of event propagation:
// Capturing phase: The event travels from the root of the DOM tree down to the target element.
// Target phase: The event is triggered on the target element.
// Bubbling phase: The event bubbles up from the target element back to the root, triggering event listeners on ancestor elements.

// event bubbling?
// This is a specific part of event propagation, referring to the phase where the event moves upward (from the target element)
//  through the ancestors in the DOM hierarchy.
//some event doesnt bubble focus,blur

//event.target,this.target,event.currenttarget

// event.currentTarget - it gives current target elemnt which it bubbles(it bubbles)
//event.target - it give only element where we triggered (it does nt bubble)
//this.target - it same as event.currenttarget

//event capturing /trickling
// The event starts at the root of the DOM tree and moves down to the target element.
//  It captures the event from the parent elements but doesn't
//  execute any handler attached to the target element until it reaches it.

// div.addeventlistner("click", function () {
//   alert(),
//     {
//       capture: true,
//     };
// });

//this way it excute it at a time its moves down

//to stop bubbling/capturing

// e.stoppropogation

//event delegation
// Event delegation is a technique in JavaScript where a single event listener is attached to a parent
//  element to handle events triggered by its child elements.
// Instead of attaching multiple event listeners to individual child elements

//event.target.closet('span') to get closet element tag

//compose and pipe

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

// protypes

// inheritance in JS => When an object trying to access variables and properties of another object

// prototype is an Object that get attach to function/method/object and this object has some hidden properties

// Whenever we create object/ function/ methods/ array/ variable , these all are attached with some hidden properties, which we call prototype

//  _proto_ is reference to prototype ( or it points towards prototype ), if we want to access prototype, we do _proto_

// prototype object has a prototype of its own, and so on until an object is reached with null as its prototype,  this is called prototype chaining
// Prototype is the mechanism that enables one object to inherit properties and methods from another object.
// Prototypal Inheritance allows JavaScript objects to share properties and methods through a prototype chain.
// Prototype chain is the lookup process where JavaScript checks the current object and its prototype for a property or method.
let object = {
  name: "ak",
  city: "den",
  getintro: function () {
    console.log(this.name);
  },
};

let object1 = {
  name: "hi",
};

object1.__proto__ = object;
console.log(object1.city);

// String coercion takes place while using the ‘ + ‘ operator. When a number is added to a string,
//  the number type is always converted to the string type.

// Example 1:

// var x = 3;
// var y = "3";
// x + y // Returns "33"
// Example 2:

// var x = 24;
// var y = "Hello";
// x + y   // Returns "24Hello";

// String  Methods All string methods return a new string. They don't modify the original string.

// String length - check length - str.length
// String charAt() - returns the character at a specified index (position) in a string - text.charAt(0)
// String charCodeAt() -  returns the code of the character at a specified index  - text.chartCodeAt(0)
// String at() - returns the character at a specified index with neg val - text.at(2) // text[2]
// String [ ]

//Extracting string parts

// String slice() -  extracts a part of a string and returns the extracted part in a new string.-
// let text = "Apple, Banana, Kiwi";
// let part = text.slice(7, 13);//Banana

// String substring() - same as slice no neg val
// String substr() - same as slice The difference is that the second parameter specifies the length of the extracted part.
let str = "Apple, Banana, Kiwi";
let part = str.substr(7, 6); //banana

// See Also:
// String Search Methods
// String Templates
// String toUpperCase() // text1.toUpperCase()
// String toLowerCase() // text1.toLowerCase()
// String concat() //
// let text1 = "Hello";
// let text2 = "World";
// let text3 = text1.concat(" ", text2);

// String trim() - The trim() method removes whitespace from both sides of a string:
// let text1 = "      Hello World!      ";
// let text2 = text1.trim();
// String trimStart() //text1.trimStart();
// String trimEnd() //text1.trimEnd();
// String padStart() //
// The padStart() method is a string method.

// To pad a number, convert the number to a string first.
// let text = "5";
// let padded = text.padStart(4, "0"); // 0005
// String padEnd()
// String repeat()
// let text = "Hello world!";
// let result = text.repeat(2); //Hello world!Hello world!

// String replace() //Regular expressions are written without quotes.
// let text = "Please visit Microsoft!";
// let newText = text.replace("Microsoft", "W3Schools"); // please visit w3schools
// String replaceAll()
// String split()

//string search
// String indexOf() - The indexOf() method returns the index (position) of the first
// occurrence of a string in a string, or it returns -1 if the string is not found:
// let text = "Please locate where 'locate' occurs!";
// let index = text.indexOf("locate",2); // 7 //2nd param start index

// String lastIndexOf() - // returns the index of the last occurrence of a specified text

// String search()-  a string for a string (or a regular expression) and returns the position of the match:
// let text = "Please locate where 'locate' occurs!";
// text.search("locate");
// text.search(/locate/);

// The search() method cannot take a second start position argument.
// The indexOf() method cannot take powerful search values (regular expressions).

// String match()-If a regular expression does not include the g modifier (global search), match() will return only the first match in the string.
// let text = "The rain in SPAIN stays mainly in the plain";
// text.match(/ain/g); //text.length 3
// String matchAll()
// String includes() - The includes() method returns true if a string contains a specified value.
// let text = "Hello world, welcome to the universe.";
// text.includes("world", 12); //start position 2nd param
// String startsWith() - returns true if a string begins with a specified value.
// let text = "Hello world, welcome to the universe.";
// text.startsWith("world", 6)
// String endsWith()
// let text = "Hello world, welcome to the universe.";
// text.endsWith("world", 11);

//array methods

// Array length
// Array toString() -  converts an array to a string of (comma separated) array values. - [1,2,3].toString();//1,2,3
// Array at() -
// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// let fruit = fruits.at(2);//apple
// Array join() - The join() method also joins all array elements into a string.
// It behaves just like toString(), but in addition you can specify the separator
// ["Banana", "Orange", "Apple", "Mango"].join(" * "); //Banana * Orange * Apple * Mango
// Array pop()  - The pop() method removes the last element from an array:

// Array push() - The push() method adds a new element to an array (at the end):

// Array shift() - The shift() method removes the first array element and "shifts" all other elements to a lower index.
// Array unshift()-  method adds a new element to an array (at the beginning)
// Array delete() - delete fruits[0];
// Array concat()-The concat() method creates a new array by merging (concatenating) existing arrays:
// const myGirls = ["Cecilie", "Lone"];
// const myBoys = ["Emil", "Tobias", "Linus"];

// const myChildren = myGirls.concat(myBoys);
// Array copyWithin() - method copies array elements to another position in an array:
// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// fruits.copyWithin(2, 0); //Banana,Orange,Banana,Orange
// Array flat() -Flattening an array is the process of reducing the dimensionality of an array.
// const myArr = [
//   [1, 2],
//   [3, 4],
//   [5, 6],
// ];
// const newArr = myArr.flat(); //1,2,3,4,5,6
// flatMap - The flatMap() method first maps all elements of an array and then creates a new array by flattening the array.
// const myArr = [1, 2, 3, 4, 5, 6];
// const newArr = myArr.flatMap((x) => [x, x * 10]);//1,10,2,20,3,30,4,40,5,50,6,60

// The splice() method adds new items to an array.
// The slice() method slices out a piece of an array.

// Array splice()
// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// fruits.splice(2, 0, "Lemon", "Kiwi");//Banana,Orange,Lemon,Kiwi,Apple,Mango
// The first parameter (2) defines the position where new elements should be added (spliced in).
// The second parameter (0) defines how many elements should be removed.
// The rest of the parameters ("Lemon" , "Kiwi") define the new elements to be added.
// The splice() methods can be used to remove array elements:
// fruits.splice(0, 1);//Orange,Apple,Mango

// Array toSpliced()
// The difference between the new toSpliced() method and the old splice() method is that the new method creates a new array, keeping the original array unchanged, while the old method altered the original array.
// Array slice()
// const fruits = ["Banana", "Orange", "Lemon", "Apple", "Mango"];
// const citrus = fruits.slice(1);

// Array indexOf() -The indexOf() method searches an array for an element value and returns its position.
// Array lastIndexOf() - returns the position of the last occurrence of the specified element.
// Array includes() -  This allows us to check if an element is present in an array
// Array find() - The find() method returns the value of the first array element that passes a test function.
// const numbers = [4, 9, 16, 25, 29];
// let first = numbers.find(myFunction);

// function myFunction(value, index, array) {
//   return value > 18;
// }

// Array findIndex()-The findIndex() method returns the index of the first array element that passes a test function.

// Array findLast()-findLast() method that will start from the end of an array and return the value of the first element that satisfies a condition.

// Array findLastIndex()- last index

// The difference between toSorted() and sort() is that the first method creates a new array,
//  keeping the original array unchanged, while the last method alters the original array.

//reversed,toreversed

//prototype in js
// in js every function and object has its own property called prototype

//protoype itself is also another object.so the prototype has its own prototype.this create prototype chain

//
// String Methods
// charAt(index) – Returns the character at the specified index.

// Returns: New value
// Example: 'hello'.charAt(1) returns 'e'.
// charCodeAt(index) – Returns the Unicode of the character at the specified index.

// Returns: New value
// Example: 'hello'.charCodeAt(1) returns 101.
// concat(string) – Joins two or more strings.

// Returns: New string
// Example: 'Hello'.concat(' World') returns 'Hello World'.
// includes(substring) – Checks if a string contains a substring.

// Returns: Boolean (true or false)
// Example: 'Hello'.includes('ell') returns true.
// indexOf(substring) – Returns the index of the first occurrence of a substring.

// Returns: New value
// Example: 'Hello'.indexOf('l') returns 2.
// lastIndexOf(substring) – Returns the index of the last occurrence of a substring.

// Returns: New value
// Example: 'Hello'.lastIndexOf('l') returns 3.
// slice(start, end) – Extracts a section of a string and returns it as a new string.

// Returns: New value
// Example: 'Hello'.slice(1, 3) returns 'el'.
// split(separator) – Splits a string into an array of substrings.

// Returns: New array
// Example: 'Hello World'.split(' ') returns ['Hello', 'World'].
// substring(start, end) – Returns the part of the string between the start and end indexes.

// Returns: New value
// Example: 'Hello'.substring(1, 3) returns 'el'.
// toLowerCase() – Converts the string to lowercase.

// Returns: New string
// Example: 'HELLO'.toLowerCase() returns 'hello'.
// toUpperCase() – Converts the string to uppercase.

// Returns: New string
// Example: 'hello'.toUpperCase() returns 'HELLO'.
// trim() – Removes whitespace from both ends of a string.

// Returns: New string
// Example: ' Hello '.trim() returns 'Hello'.
// replace(searchValue, newValue) – Replaces the first match of searchValue with newValue.

// Returns: New string
// Example: 'Hello'.replace('H', 'J') returns 'Jello'.
// replaceAll(searchValue, newValue) – Replaces all matches of searchValue with newValue.

// Returns: New string
// Example: 'foo foo foo'.replaceAll('foo', 'bar') returns 'bar bar bar'.
// match(regex) – Searches a string using a regular expression and returns an array of matches.

// Returns: Array
// Example: 'Hello'.match(/l/g) returns ['l', 'l'].
// search(regex) – Searches a string for a match against a regular expression and returns the index of the match.

// Returns: New value
// Example: 'Hello'.search(/e/) returns 1.
// startsWith(substring) – Checks if a string starts with a given substring.

// Returns: Boolean (true or false)
// Example: 'Hello'.startsWith('H') returns true.
// endsWith(substring) – Checks if a string ends with a given substring.

// Returns: Boolean (true or false)
// Example: 'Hello'.endsWith('o') returns true.
// Array Methods
// concat(array) – Merges two or more arrays.

// Returns: New array
// Example: [1, 2].concat([3, 4]) returns [1, 2, 3, 4].
// every(callback) – Tests whether all elements pass the test implemented by the provided function.

// Returns: Boolean (true or false)
// Example: [1, 2, 3].every(x => x > 0) returns true.
// filter(callback) – Creates a new array with all elements that pass the test implemented by the provided function.

// Returns: New array
// Example: [1, 2, 3].filter(x => x > 1) returns [2, 3].
// find(callback) – Returns the first element that satisfies the condition.

// Returns: New value (element) or undefined
// Example: [1, 2, 3].find(x => x > 1) returns 2.
// findIndex(callback) – Returns the index of the first element that satisfies the condition.

// Returns: New value (index) or -1
// Example: [1, 2, 3].findIndex(x => x > 1) returns 1.
// forEach(callback) – Executes a function on each element.

// Returns: Nothing (undefined), modifies the array indirectly if callback does.
// Example: [1, 2, 3].forEach(x => console.log(x)).
// includes(value) – Checks if an array contains a value.

// Returns: Boolean (true or false)
// Example: [1, 2, 3].includes(2) returns true.
// indexOf(value) – Returns the index of the first occurrence of a value.

// Returns: New value (index) or -1
// Example: [1, 2, 3].indexOf(2) returns 1.
// join(separator) – Joins all elements into a string.

// Returns: New string
// Example: [1, 2, 3].join(', ') returns '1, 2, 3'.
// map(callback) – Creates a new array populated with the results of calling a function on every element.

// Returns: New array
// Example: [1, 2, 3].map(x => x * 2) returns [2, 4, 6].
// pop() – Removes the last element from the array.

// Modifies original array
// Example: let arr = [1, 2, 3]; arr.pop(); modifies arr to [1, 2].
// push(element) – Adds an element to the end of the array.

// Modifies original array
// Example: let arr = [1, 2]; arr.push(3); modifies arr to [1, 2, 3].
// reduce(callback, initialValue) – Reduces the array to a single value.

// Returns: New value (accumulated result)
// Example: [1, 2, 3].reduce((acc, x) => acc + x, 0) returns 6.
// reverse() – Reverses the order of the elements.

// Modifies original array
// Example: let arr = [1, 2, 3]; arr.reverse(); modifies arr to [3, 2, 1].
// shift() – Removes the first element from the array.

// Modifies original array
// Example: let arr = [1, 2, 3]; arr.shift(); modifies arr to [2, 3].
// slice(start, end) – Returns a shallow copy of a portion of an array.

// Returns: New array
// Example: [1, 2, 3].slice(1) returns [2, 3].
// some(callback) – Tests whether at least one element passes the test implemented by the provided function.

// Returns: Boolean (true or false)
// Example: [1, 2, 3].some(x => x > 2) returns true.
// sort(callback) – Sorts the elements in place.

// Modifies original array
// Example: let arr = [3, 1, 2]; arr.sort(); modifies arr to [1, 2, 3].
// splice(start, deleteCount, item1, item2, ...) – Adds/removes elements from the array.

// Modifies original array
// Example: let arr = [1, 2, 3]; arr.splice(1, 1); modifies arr to [1, 3].
// unshift(element) – Adds one or more elements to the beginning of the array.

// Modifies original array
// Example: let arr = [1, 2]; arr.unshift(0); modifies arr to [0, 1, 2].
// Summary of Modification:
// Methods that modify the original array:
// pop(), push(), reverse(), shift(), sort(), splice(), unshift()
// Methods that return a new value or array:
// concat(), every(), filter(), find(), findIndex(), includes(), indexOf(), join(), map(), reduce(), slice(), some(), etc.
// These are the most commonly used string and array methods in JavaScript along with their behavior in terms of returning or modifying.
