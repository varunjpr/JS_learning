// console.log(same([1, 2, 3], [4, 1, 9])); //true
// console.log(same([1, 2], [4, 1, 9])); //false
// console.log(same([1, 2, 3], [4, 4, 9])); //false

// function same(arr1, arr2) {
//   if (arr1.length !== arr2.length) return false;
//   for (i = 0; i < arr1.length; i++) {
//     if (!arr2.includes(arr1[i] ** 2)) {
//       return false;
//     }
//   }
//   return true;
// }

// function same(arr1, arr2) {
//   // Check if arrays have the same length
//   if (arr1.length !== arr2.length) return false;

//   // Create a Set from arr2 for O(1) lookup
//   const squaredValues = new Set(arr2);
//   console.log(squaredValues);
//   // Check if each squared value of arr1 is in the Set
//   for (let i = 0; i < arr1.length; i++) {
//     if (!squaredValues.has(arr1[i] ** 2)) {
//       return false;
//     }
//   }
//   return true;
// }

// // Test cases
// console.log(same([1, 2, 3, 2], [4, 1, 9, 9])); // true
// console.log(same([1, 2], [4, 1, 9])); // false
// console.log(same([1, 2, 3], [4, 4, 9])); // false

function same(arr1, arr2) {
  // Check if arrays have the same length
  const arr1val = {};
  const arr2val = {};
  if (arr1.length !== arr2.length) return false;
  for (let x of arr1) {
    arr1val[x] = (arr1val[x] || 0) + 1;
  }
  for (let x of arr2) {
    arr2val[x] = (arr2val[x] || 0) + 1;
  }
  console.log(arr1val, arr2val, "arr");
  for (let x in arr1val) {
    if (!arr2val[x ** 2]) {
      return false;
    }
    if (arr1val[x] !== arr2val[x ** 2]) {
      return false;
    }
  }
  return true;
}

// Test cases
console.log(same([1, 2, 3, 2], [4, 1, 9, 2])); // true
// console.log(same([1, 2], [4, 1, 9])); // false
// console.log(same([1, 2, 3], [4, 4, 9])); // false
