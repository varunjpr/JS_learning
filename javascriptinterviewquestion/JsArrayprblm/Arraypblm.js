//1
// The problem involves executing a set of tasks defined in an object (tasks). Each task has:

// A job function that simulates some work (e.g., using setTimeout).

// An optional dependencies array that lists other tasks that must be completed before this task can start.

// The goal is to execute the tasks in such a way that:

// Tasks with no dependencies can start immediately.

// const tasks = {
//   a: {
//     job: (finish) =>
//       setTimeout(() => {
//         console.log("a done");
//         finish();
//       }, 5000),
//   },
//   b: {
//     job: (finish) =>
//       setTimeout(() => {
//         console.log("b done");
//         finish();
//       }, 2000),
//     dependencies: [],
//   },
//   c: {
//     job: (finish) =>
//       setTimeout(() => {
//         console.log("c done");
//         finish();
//       }, 3000),
//     dependencies: ["a", "b"],
//   },
//   d: {
//     job: (finish) =>
//       setTimeout(() => {
//         console.log("d done");
//         finish();
//       }, 1000),
//     dependencies: [],
//   },
//   e: {
//     job: (finish) =>
//       setTimeout(() => {
//         console.log("e done");
//         finish();
//       }, 2000),
//     dependencies: ["a", "b"],
//   },
//   f: {
//     job: (finish) =>
//       setTimeout(() => {
//         console.log("f done");
//         finish();
//       }, 2000),
//     dependencies: ["d"],
//   },
// };
// // console.log(Object.keys(tasks), "obj");
// const tasKlist = Object.keys(tasks);

// const independenttasKlist = tasKlist.filter(
//   (ele) => !tasks[ele].dependencies || !tasks[ele].dependencies.length
// );
// const dependenttasKlist = tasKlist.filter(
//   (ele) => !independenttasKlist.includes(ele)
// );

// const completedtasK = [];
// const inprogresstasK = [];

// function completeFunction(ele) {
//   console.log(ele);
// }
// independenttasKlist.forEach((ele) =>
//   tasks[ele].job(() => completeFunction(ele))
// );

//2

// ## Flatten a nested array

// Test
//   const nestedArray = [1, [2, 3, [4, 5]], 6, [[7], [8, 9]]];
//   console.log(flattenRecursive(nestedArray)); // Expected output: [1, 2, 3, 4, 5, 6, 7, 8, 9]

// function flattenarray(arr) {
//   let result = [];
//   for (let x of arr) {
//     if (Array.isArray(x)) {
//       result.push(...flattenarray(x));
//     } else {
//       result.push(x);
//     }
//   }
//   return result;
// }

// console.log(flattenarray([1, 2, [1, 2], 3, [4], 5]));
// console.log(...[2, 3]);

// #3
// ## Find a first pair whose sum is zero using indexing
// const result = getSumPairZero([-6, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 8]);
// console.log(result); // [-6, 6]

// function getSumPairZero(arr) {
//   let left = 0;
//   let right = arr.length - 1;

//   while (left < right) {
//     let sum = arr[left] + arr[right];
//     if (sum == 0) {
//       return [arr[left], arr[right]];
//     } else if (sum > 0) {
//       right--;
//     } else {
//       left++;
//     }
//   }
// }
// console.log(getSumPairZero([-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]));

//4
//## Find the largest elements from the 2 dimensional array
// const arr = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9],
// ];
// console.log(findLargestElement(arr)); // Output: 9

// function findLargestElement(matrix) {
//   let max = matrix[0][0];

//   for (i = 0; i < matrix.length; i++) {
//     for (j = 0; j < matrix[i].length; j++) {
//       if (matrix[i][j] > max) {
//         max = matrix[i][j];
//       }
//     }
//   }
//   return max;
// }
// const arr = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9],
// ];
// console.log(findLargestElement(arr));

// **calculate sum of numbers in an nested array**
// console.log(sumArray([1, 2, [3, [4], [5, 6]], [7]])); // 28

// function sumarray(iparr) {
//   let sum = 0;
//   for (let x of iparr) {
//     if (Array.isArray(x)) {
//       sum = sum + sumarray(x);
//     } else {
//       sum = sum + x;
//     }
//   }
//   return sum;
// }

// console.log(sumarray([1, 2, [3, [4], [5, 6]], [7]]));

//## Max word length in an array
// console.log(longestWordLength); // Output: 11

// const words = ["apple", "banana", "cherry", "dragonfruit", "elderberry"];

// const longestWordLength = words.reduce((maxlength, word) => {
//   const currlength = word.length;
//   return currlength > maxlength ? currlength : maxlength;
// }, 0);
// console.log(longestWordLength);

// ## Transpose a 2D matrix (array of arrays)
// const matrix = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9],
//   ];
//   const transposedMatrix = transpose(matrix);
//   console.log(transposedMatrix);
//   ```
// const matrix = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9],
// ];
// function transpose() {
//   const rows = matrix.length;
//   const columns = matrix[0].length;
//   const transposed = Array.from({ length: rows }, () => Array(rows).fill(0));
//   for (i = 0; i < rows; i++) {
//     for (j = 0; j < columns; j++) {
//       transposed[j][i] = matrix[i][j];
//     }
//   }
//   return transposed;
// }
// const transposedMatrix = transpose(matrix);
// console.log(transposedMatrix);

// ## Get Last N elements

// **Approach Taken**
// const myArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
// console.log(getLastNElements(myArray, 5)); // Output: [ 7, 8, 9, 10, 11]
// ```
// function getLastNElements(array, n) {
//   return array.slice(-n);
// }
// // function getLastNElements(array, n) {
// //   // Math.max(0, 11-5) is 6 that turns into array.slice(6) that turns into slicing from index 6 to last (ex: index 6 is 7, so 7 to 11 is logged on console)
// //   return n >= 0 ? array.slice(Math.max(0, array.length - n)) : [];
// // }

// const myArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
// console.log(getLastNElements(myArray, 5)); // Output: [ 7, 8, 9, 10, 11]

// ## Print the duplicates in an array
// const newArray = [1, 2, 1, , 5, 3, 4, 3, 5];
// const duplicateElements = toFindDuplicates(newArray); // [1, 3, 5]
// console.log(duplicateElements);
// ```

function toFindDuplicates(array) {
  const unique = new Set();
  const duplicate = new Set();
  for (let item of array) {
    if (unique.has(item)) {
      duplicate.add(item);
    } else {
      unique.add(item);
    }
  }
  console.log(unique, duplicate);

  return [...duplicate];
}

const newArray = [1, 2, 1, , 5, 3, 4, 3, 5];
const duplicateElements = toFindDuplicates(newArray); // [1, 3, 5]
console.log(duplicateElements, "dup");

// ## Calculate the `average` score of students who `scored above 90`

// ```js
// // Input
// const students = [
//   { name: 'John', score: 85 },
//   { name: 'Sarah', score: 92 },
//   { name: 'Michael', score: 88 },
//   { name: 'Emma', score: 95 },
//   { name: 'Daniel', score: 90 },
// ];
// const students = [
//   { name: "John", score: 85 },
//   { name: "Sarah", score: 92 },
//   { name: "Michael", score: 88 },
//   { name: "Emma", score: 95 },
//   { name: "Daniel", score: 90 },
// ];
// const above90StudentsAverage = students
//   .filter((student) => student.score > 90)
//   .reduce((acc, curr, i, arr) => acc + curr.score / arr.length, 0);
// console.log(above90StudentsAverage); // Output: 93.5 (average of 95 and 92)
// // ```

//**calculate sum of numbers in an nested array**
// console.log(sumArray([1, 2, [3, [4], [5, 6]], [7]])); // 28

function sumarray(inputArray) {
  let sum = 0;
  for (let elements of inputArray) {
    if (Array.isArray(elements)) {
      sum = sum + sumarray(elements);
    } else {
      sum = sum + elements;
    }
  }
  return sum;
}

console.log(sumarray([1, 2, [3, [4], [5, 6]], [7]]));
