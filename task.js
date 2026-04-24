//javascript
//1
function reverseString(str){
  let reversed = "";
  
  for (let i =str.length - 1; i>=0; i--){
    reversed += str[i];
  }

  return reversed;

}

console.log(reverseString("hello"));

//2

function findSecondLargest(arr){
    if (arr.length < 2){
        return "Array should have at least 2 elements";
    }

    let largest = -Infinity;
    let secondLargest = -Infinity
    
    for (let i = 0;i < arr.length; i++){
        if(arr[i] > largest){
            secondLargest = largest;
            largest = arr[i];
        }
        else if (arr[i] > secondLargest && arr[i] !== largest){
            secondLargest= arr[i];
        }
    }

    return secondLargest === -Infinity
    ? "No second largest element"
    :secondLargest;
}
console.log(findSecondLargest([40,8,5,10,15])); //15


//3

function areAnagrams(str1, str2){
    str1 = str1.replace(/\s/g, "").toLowerCase();
    str2 = str2.replace(/\s/g, "").toLowerCase();

    if (str1.length !== str2.length){
        return false;
    }

    let count = {};

    for (let char of str1){
        count[char] = (count[char] || 0) +1;
    }
     for (let char of str2) {
        if (!count[char]) {
            return false;
        }
        count[char]--;
     }
     return true;
}

//4
 function debounce(func , delay){
    let timer;
    return function(...args){
        clearTimeout(timer);

        timer =setTimeout(()=>{
        func.apply(this, args);
    }, delay);
};
 }

 //5
 function flattenArray(arr){
    let result =[];

    for (let i = 0; i<arr.length; i++){
        if (Array.isArray(arr[i])){
            result = result.concat(flattenArray(arr[i]));
        }
        else{
            result.push(arr[i]);
        }
    }

    return result;
 }

 //6
 // "== performs type coercion, so empty array becomes 0 and equals false so result comes true ,
 // while ===checks type and value strictly , so it returns false. "

 //7 

 function removeDuplicates(arr){
    return arr.filter((item, index) => arr.indexOf(item) === index);
 }
console.log(removeDuplicates([1,5,5,6,6,7,7]));

//8
//shallow copy duplicates only first level only top level values,nested objects and arrays are shared
//while deep copy recursively duplicates all nested objects but nos shared reference
//shallow copy

const original={
    name:"Akash",
    address: {
        city: "pune"
    }
};
const copy ={...original };
copy.address.city = "mumbai";
console.log(original.address.city);

//deer copy
const original={
    name:"Akash",
    address: {
        city: "pune"
    }
};

const copy = JSON.parse(JSON.stringify(original));
copy.address.city = "mumbai" ;
console.log(original.address.city);

//9
//outout: 3 3 3
//when using var all callbacks share the same variable , so they print the final value same.

//10
if (!Array.prototype.myMap) {
  Array.prototype.myMap = function (callback, thisArg) {
    if (this == null) {
      throw new TypeError("Array.prototype.myMap called on null or undefined");
    }

    if (typeof callback !== "function") {
      throw new TypeError(callback + " is not a function");
    }

    const result = [];
    const arr = this;

    for (let i = 0; i < arr.length; i++) {
      if (i in arr) {
        result[i] = callback.call(thisArg, arr[i], i, arr);
      }
    }

    return result;
  };
}


