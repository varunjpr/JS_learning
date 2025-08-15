// var longestCommonPrefix = function(strs) {
//     if(strs.length ===0) return ""
//     let prefix = strs[0]
//     for(let i=0;i<strs.length;i++){
//         while(strs[i].indexOf(prefix)!==0){
//             prefix=prefix.slice(0,-1)
//             if(prefix=="")return ""
//         }
//     }
//     return prefix
// };
// console.log(longestCommonPrefix(['flower','flow','flat']))

// var strStr = function(haystack, needle) {
//     return haystack.indexOf(needle)
// };

// console.log(strStr("sadbutsad","sad"))

// var isValid = function(str) {
//     const stack=[]
//     for(let ch of str){
//     if(ch=="(") {
//         stack.push(")")
//     }else if(ch=="{"){
//                 stack.push("}")
//     }else if (ch=="["){
//                 stack.push("]")
//     }else{
//         if(stack.pop() !==ch )
//         {
//                     console.log(stack)

//             return false}
//     }
//     }
//     return stack.length === 0
// };
// console.log(isValid("{}")
// )

// var isEmpty = function(obj) {
//     if(Array.isArray(obj)){
//         return obj.length === 0
//     }else {
//         return Object.Keys(obj).length ===0
//     }
// };

// console.log(isEmpty({a:"abc"}))

// var removeElement = function(nums, val) {
//     let k = 0
//     for(let i=0;i<nums.length;i++){
//         if(nums[i]!== val){
//             k++
//         }
//     }
//     return k
// };
// console.log(removeElement([3,2,2,3]
// ,3))
