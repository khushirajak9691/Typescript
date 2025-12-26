//FUNCTION DECLARETION_____________
//Greeting function define_
//function greet(name:string,id:number){
  //console.log(`welcome,${name} amd your id is ${id}`);
//}
//function call
//greet("vinod",1);

//QUESTION 1________________
//Create a function called calculateAverage that takes an array of numbers as a parameter and return the average of those numbers?

// function calculateAverage(numbers: number[]): number {
//   if (numbers.length === 0) {
//     return 0; 
//   }

//   let sum = 0;

//   for (let num of numbers) {
//     sum += num;
//   }

//   return sum / numbers.length;
// }

// // Example 
// const result = calculateAverage([10, 20, 30, 40]);
// console.log(result); 


//QUESTION 2___________________
//Write a function called findMaxValue that takes an  array of numbers as a parameter and return the maximum value in the array?
function findMaxValue(numbers: number[]): number {
  if (numbers.length === 0) {
    throw new Error("Array is empty");
  }

  let max = -Infinity;

  for (let num of numbers) {
    if (num > max) {
      max = num;
    }
  }

  return max;
}


