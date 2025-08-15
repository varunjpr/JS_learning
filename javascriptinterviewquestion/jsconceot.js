// promise/
// promise is a object of eventual completion or rejection of asyncronous function
// settled -> got the result it has 2 derevation
// resolve or fullfiled or success
// reject or failure

const promiseconcept = new Promise((resolve, reject) => {
  let x = 0;
  if (x == 0) {
    resolve("ok");
  } else {
    reject("error");
  }
});

promiseconcept.then((e) => {
  console.log(e);
});
const p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("p1 success");
  }, 2000);
});

const p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    // resolve("p2 success");
    resolve("p2 success");
  }, 3000);
});

const p3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("p3 success");
  }, 5000);
});
// promise all
// ex Promise.all([p1,p2,p3])
// it will wait for all the api to finish and send data if one of the api fail it throws the error immediatly
// o/p [result,result,result]

// Promise.all([p1, p2, p3])
//   .then((e) => console.log(e))
//   .catch((e) => console.error(e));

// ex Promise.allsettled
// ex promise.allsettled([p1,p2,p3])
// it is same as all but if one of the api is failed it still wait for other api for response and return respective api's values and error
// o/p [result,error,result]
// each response obj gives status and value
// Promise.allSettled([p1, p2, p3])
//   .then((e) => console.log(e))
//   .catch((e) => console.error(e));

// Promise.race
// promise.race([p1,p2,p3])
// it returns first settled response if first success response is error it throws error or if it success it returns success
// o/p (error)
// keyword first settled promise

// Promise.race([p1, p2, p3])
//   .then((e) => console.log(e))
//   .catch((e) => console.error(e));

// Promise.any
// Promise.any([p1,p2,p3]) it seeks for first success
// it returns first settleed response if first api throws error it wait for success api and send response if all the api fails
// it throws error for all their value
// o/p (success) // o/p[error,error,error] aggeregagte error

// Promise.any([p1, p2, p3])
//   .then((e) => console.log(e))
//   .catch((e) => console.error(e));

// ASYNC FUNCTIONS
// Async is a keyword it used to create async function
// async functions always returns a promise
// example
// it alwasys return the promise even though we return string
// async and await is a combo used to handle the promise
// we use await in front of the promise
// async function getdata() {
//   return "namaste";
// }
const p = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("promise resolved");
  }, 2000);
});

// function getdata() {
//   p.then(() => console.log("resolved"));
//   console.log("ji");
// }
// getdata();

async function handledata() {
  const data = await p;
  console.log(data, "hi");
  console.log("res2");
}
handledata();

// async function in backend doestnt wait at awaitp it exitcallback and come back the callback after resolved

// async function handlepromise() {
//   const data = await fetch("https://api.github.com/users/varun700");
//   const data1 = await data.json();

//   console.log(data1, "hi");
// }
// handlepromise();

// callback

// function call1(callback) {
//   setTimeout(() => {
//     console.log("hic1");
//     callback();
//   }, 5000);
// }
// function call2(callback) {
//   setTimeout(() => {
//     console.log("hic2");
//     callback();
//   }, 2000);
// }
// function call3(callback) {
//   setTimeout(() => {
//     console.log("hic3");
//     callback();
//   }, 4000);
// }
// function call4(callback) {
//   setTimeout(() => {
//     console.log("hic4");
//     callback();
//   }, 3000);
// }
// // call1();
// // call2();
// // call3();
// // call4();
// call1(() => {
//   call2(() => {
//     call3(() => {
//       call4(() => {
//         console.log("all the task cll");
//       });
//     });
//   });
// });
// console.log("all the task completed");

// Generator
// they allow you to define an iterative algorithm by writing a single function whose execution is not continuous.
function* simplegenerator() {
  yield 1;
  yield 2;
}
const generatorobject = simplegenerator();
const generatorobject2 = simplegenerator();
console.log(generatorobject.next());
console.log(generatorobject.next());
console.log(generatorobject.next());
console.log(generatorobject2.next());
console.log(generatorobject2.next());
console.log(generatorobject2.next());

// // usecase of generator used to do infinite loop ex creation of id

// function* generatorid() {
//   let id = 13203;
//   while (true) {
//     yield id;
//     id += 7;
//   }
// }
// const id = generatorid();
// console.log(id.next());
// console.log(id.next());
// iterate
// function* generateiter(arr) {
//   for (i = 0; i < arr.length; i++) {
//     yield arr[i];
//   }
// }
// const iterateval = generateiter([1, 2, 5]);
// console.log(iterateval.next());
// console.log(iterateval.next());
// console.log(iterateval.next());

// we can return value in yield

// function* rtrnyield() {
//   let id = 1;
//   while (true) {
//     const inc = yield id;
//     if (inc != null) {
//       id += inc;
//     } else {
//       id++;
//     }
//   }
// }
// const nxtval = rtrnyield();
// console.log(nxtval.next());
// console.log(nxtval.next(5));

// call,bind,apply

let testname = {
  firstname: "varun",
  lastname: "ronaldo",
  printfullname: function (data1, data2) {
    console.log(this.firstname, this.lastname, data1, data2);
  },
};
console.log(testname.printfullname());
let name2 = {
  firstname: "cristiano",
  lastname: "benaldo",
};

// using call method we can do function borrowing
// we can borrow function from other obj and use the data of some other obj

// function borroqing
testname.printfullname.call(name2); //we send refrence of this,were this need to be pointed
// we can pass argument to after the this reference
testname.printfullname.call(name2, "TEST1", "test2");

// apply
// it is same as call but only changes is in giving argument it shld be in arr
testname.printfullname.apply(name2, ["h1", "h2"]);

// bind method
// it is same as apply method but it doent call function it returns the function then we can call it later
let printname = testname.printfullname.bind(name2, "he1", "he2");
console.log(printname());

// currying
// transform function of multiple argument into several function of single argument in sequence
// It helps us to create a higher-order function
// It reduces the chances of error in our function by dividing it into multiple smaller functions that can handle one responsibility.
// we can do currying by two method
// bind
// closure

// bind

let multiply = function (x, y) {
  console.log(x + y);
};
// presetting arugument inside bind
let multiplybytwo = multiply.bind(this, 2);
console.log(multiplybytwo(2)); //4

//closure
let multiply1 = function (x) {
  return function (y) {
    console.log(x, y);
  };
};

let multiply1val = multiply1(2);
multiply1val(6);

// shallow copy vs deep copy happens only nested obj

// shallow copy
// shallow copy in nested obj case will modify the parent
// object property value if cloned value property is changed

const person = {
  name: "happy",
  age: 30,
  address: {
    city: "delhi",
    country: "india",
  },
};

// shallow copy using object.assign()

// const shallowobj = Object.assign({}, person);
// const shallowobj = { ...person }; //same as above
// shallowobj.address.city = "tamilnadu";

// console.log(person.address.city); // tamilnadu

//deepcopy
// deep property will nt modify the parent object property value

// const deepcopy = JSON.parse(JSON.stringify(person));
// deepcopy.address.city = "mumbai";
// console.log(person.address.city); // delhi

//debounce
const input = document.querySelector("input");
const debounces = document.getElementById("Debounce");
const defaults = document.getElementById("default");

const updatedebouncetxt = debouncefunc((txt) => {
  console.log(txt, "de");
  debounces.textContent = txt;
}, 1000);
input.addEventListener("input", (e) => {
  defaults.textContent = e.target.value;
  updatedebouncetxt(e.target.value);
});

function debouncefunc(cb, delay) {
  console.log(cb, delay);
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      cb(...args);
    }, delay);
  };
}
