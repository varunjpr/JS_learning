const fetchapi = fetch("https://api.sampleapis.com/avatar/info");

console.log(fetchapi.then((data) => console.log(data)));
const data = fetchapi.then((data) => console.log(data));
setTimeout(() => {
  console.log(fetchapi);
}, 5000);
// first it give obj with state of fullfilled and undefined after api succ it returns data
// promise obj are immutable
// containerfor future value
// promise is an object eventual completion or failure of asyncronus obj
const promisedata = new Promise((res, rej) => {
  res("hi");
});
