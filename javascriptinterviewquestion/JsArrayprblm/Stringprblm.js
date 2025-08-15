// ## Check if two strings are anagrams
// Example usage:
// console.log(areAnagrams('listen', 'silent')); // true
// console.log(areAnagrams('hello', 'world')); // false
// ```
// function areAnagrams(str1, str2) {
//   if (str1.length !== str2.length) return false;
//   let charcount = {};
//   for (let char of str1) {
//     charcount[char] = (charcount[char] || 0) + 1;
//   }
//   console.log(charcount);
//   for (let char of str2) {
//     if (!charcount[char]) return false;
//     charcount[char]--;
//   }
//   return true;
// }
// console.log(areAnagrams("listen", "silent")); // true
// console.log(areAnagrams("hello", "world"));

// ### Convert String into an object

// ```js
// Input - > stringToObject("a.b.c", "someValue");
// Output -> {a: {b: {c: "someValue"}}}
// ```

// ```js

// function stringToObject(str, finalvalue) {
//   const strtoarr = str.split(".");
//   let value = finalvalue;
//   for (i = strtoarr.length - 1; i >= 0; i--) {
//     // i == strtoarr.length - 2
//     //   ? (value[strtoarr[i]] = finalvalue)
//     //   : (value[strtoarr[i]] = { ...value });
//     value = { [strtoarr[i]]: value };
//   }
//   return value;
// }
// console.log(stringToObject("a.b.c", "someValue", "strtoarr"));
//
//
//
//

// ## Deepest value in the object using a string

// console.log(deepValueInObj(obj, "a.b.c")); // Output: 42
// console.log(deepValueInObj(obj, "a.b.x")); // Output: null

// function deepValueInObj(obj, str) {
//   console.log(obj);
//   const strtoarr = str.split(".");
//   for (i = 0; i < strtoarr.length; i++) {
//     if (!obj[strtoarr[i]]) return null;
//     obj = obj[strtoarr[i]];
//   }
//   return obj;
// }
// const obj = {
//   a: {
//     b: {
//       c: 42,
//     },
//   },
// };
// console.log(deepValueInObj(obj, "a.b.c")); // Output: 42

//
//
//

// ## Convert camelCase to snake_case
// function camelToSnakeCase(str) {
//   return str.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1_$2').toLowerCase();
// }

// const camelCaseStr = 'otherArrayIsDuplicate';
// const snakeCaseStr = camelToSnakeCase(camelCaseStr);
// console.log(snakeCaseStr); //other_array_is_duplicate
// ```

//
//
// ## String Compression

// console.log(stringCompression('')); //Please enter valid string.
// console.log(stringCompression('aaaa')); //a4
// console.log(stringCompression('aaaabbc')); //a4b2c1
// console.log(stringCompression('aaaabbcaabb')); //a4b2c1a2b2
// function stringCompression(str) {
//   if (!str) return "Please enter valid string.";
//   let string = "";
//   let count = 0
//   for(i=0;i<str.length;i++){
//     count ++
//    if(str[i]!= str[i+1]){
//      string += str[i]+count
//      count = 0
//    }
//   }
//   return string
// }

// console.log(stringCompression("aaaabbc")); //a4b2c1

//
//
//
//
