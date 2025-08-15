console.log(validannagrm("", "")); //true
console.log(validannagrm("aaz", "zza")); //false
console.log(validannagrm("anagram", "nagaram")); //true
console.log(validannagrm("anagram", "nagaram")); //true

function validannagrm(val1, val2) {
  if (val1 == "" && val2 == "") return true;
  if (val1.length !== val2.length) return false;
  let val1count = {};
  let val2count = {};
  for (let x of val1) {
    val1count[x] = (val1count[x] | 0) + 1;
  }
  for (let x of val2) {
    val2count[x] = (val2count[x] | 0) + 1;
  }
  for (let key in val1count) {
    if (!val2count[key]) {
      return false;
    }
    if (val1count[key] !== val2count[key]) {
      return false;
    }
  }
  return true;
}
// validAnagram
