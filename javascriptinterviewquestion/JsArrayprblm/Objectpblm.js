// JavaScript Object Key Behavior
// Automatic String Conversion: When you use any value as an object key, JavaScript automatically converts it to a string

// javascript
// const obj = {};
// obj[1] = "one";      // Number 1 becomes string "1"
// obj["1"]             // Returns "one" (same key)
// Undefined vs Non-existent Keys:

// Accessing a non-existent key returns undefined

// But when you assign to it, JavaScript creates the property

// ## Find the matching object property
// console.log(findMatchingObjectProperty(obj, ['z', 'z1'])); // Output: true
// const obj = {
//   a: 1,
//   b: {
//     c: [
//       {
//         d: "d1",
//       },
//       {
//         z: "z1",
//       },
//     ],
//     m: "m2",
//   },
// };
// function findMatchingObjectProperty(obj, [key, value]) {
//   for (let prop in obj) {
//     const current = obj[prop];
//     if (prop === key && current === value) {
//       return true;
//     }
//     if (typeof current === "object") {
//       if (findMatchingObjectProperty(current, [key, value])) {
//         return true;
//       }
//     }
//   }
//   return false;
// }
// console.log(findMatchingObjectProperty(obj, ["z", "z1"])); // Output: true

//2. ## Find the occurrences
// const people = [
//   { name: "Mary", gender: "girl" },
//   { name: "Paul", gender: "boy" },
//   { name: "John", gender: "boy" },
//   { name: "Lisa", gender: "girl" },
//   { name: "Bill", gender: "boy" },
//   { name: "Maklatura", gender: "girl" },
//   { name: "Sara", gender: "girl" },
// ];

// //   const output = countGender(people);
// //   console.log('boys:', output.boy); // Outputs: "boys: 3"
// //   ```
// function countGender(people) {
//   //   let boys = 0;
//   //   let girls = 0;
//   //   for (let obj of people) {
//   //     if (obj.gender === "boy") {
//   //       boys++;
//   //     } else if (obj.gender === "girl") {
//   //       girls++;
//   //     }
//   //   }
//   //   return { boys, girls };
//   return people.reduce(
//     (acc, curr, value) => {
//       return curr.gender === "boy"
//         ? { boys: acc.boys + 1, girls: acc.girls }
//         : { girls: acc.girls + 1, boys: acc.boys };
//     },
//     {
//       boys: 0,
//       girls: 0,
//     }
//   );
// }

// const output = countGender(people);
// console.log("boys:", output); // Outputs: "boys: 3"

// #3

//input
const data = {
  id: 1,
  name: ["P1", "P4"],
  next: {
    id: 2,
    name: ["P3"],
    next: {
      id: 3,
      name: ["P3", "P4", "P5"],
      next: {
        id: 4,
        name: ["P1", "P2", "P4"],
        next: {
          id: 5,
          name: ["P2", "P3", "P5"],
          next: null,
        },
      },
    },
  },
};
// Output: {P1: 2, P4: 3, P3: 3, P5: 2, P2: 2}

function accumulatePlayerCounts(data, curr) {
  const value = curr;

  if (data.name) {
    const val = data.name.map((e) => (value[e] = (value[e] || 0) + 1));
    console.log(val, value);
  }
  if (data.next == null) {
    return value;
  }
  return accumulatePlayerCounts(data.next, value);
}

console.log(accumulatePlayerCounts(data, {}));
