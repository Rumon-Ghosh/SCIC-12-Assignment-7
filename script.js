// Problem 1: Reverse a String
const reverseString = (str) => {
  const result = str.split("").reverse().join("");
  return result;
}
// console.log(reverseString("hello"));


// Problem 2: Count Vowels in a String
const vowels = ["a", "e", "i", "o", "u"];
const countVowels = (str) => {
  let count = 0;
  for (const char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  } 
  return count;
}
// console.log(countVowels("programming"));


// Problem 3: Check for Palindrome
const isPalindrome = (str) => {
  const reversedStr = str.split("").reverse().join("");
  if (str === reversedStr) {
    return true;   
  } else {
    return false
  }
} 
// console.log(isPalindrome("refer"));


// Problem 4: Find the Maximum Number
const maxNumber = (arr) => {
  let max = arr[0]

  for (const number of arr) {
    if (number > max) {
      max = number
    }
  }

  return max
}
// console.log(maxNumber([5, 1, 9, 3]))


// Problem 5: Remove Duplicates from an Array
const removeDuplicate = (array) => {
  const uniqueArray = [];

  for (const item of array) {
    if (uniqueArray.includes(item) === false) {
      uniqueArray.push(item);
    }
  }

  return uniqueArray;
}
// console.log(removeDuplicate([2, 2, 3, 5, 5, 6, 7,]))


// Problem 6: Sum of All Numbers in an Array
const sumTotal = (arr) => {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i]
  }

  return sum;
}
// console.log(sumTotal([1, 2, 3, 4]))


// Problem 7: Find Even Numbers in an Array
const findEven = (arr) => {
  let even = [];

  for (const num of arr) {
    if (num % 2 === 0) {
      even.push(num)
    }
  }

  return even
}
// console.log(findEven([2, 3, 4, 5, 6, 7]))


// Problem 8: Capitalize First Letter of Each Word
const capitalizeFirstLetter = (str) => {
  const words = str.split(" ");
  const capitalized = [];
  
  for (const word of words) {
    const result = word.charAt(0).toUpperCase() + word.slice(1);
    capitalized.push(result);
  }
  
  const capital = capitalized.join(" ");
  return capital;
}
// console.log(capitalizeFirstLetter("hello world"));


// Problem 9: Find the Factorial of a Number
function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result = result * i;
    }
    return result;
}
// console.log(factorial(5));


// Problem 10: PingPong Challenge
const pingPongFunc = (num) => {
  for (let i = 1; i <= num; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
     console.log("PingPong")
    } else if (i % 3 === 0) {
     console.log("Ping")
    } else if (i % 5 === 0) {
     console.log("Pong")
    } else {
      console.log(i)
   }
  }
}
// pingPongFunc(20)






