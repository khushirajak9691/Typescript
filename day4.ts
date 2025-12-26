//TYPE INFERENCE_____________________
//let myName="khushi";
//let myFavnumber=25;
//let myFirstName="khushi";//The compiler infers the type string for the variable name.
//let age=25;//The compiler infers the type number for the variable age.
//let isValid=true;//The compiler innfers the type boolean for the variable isValid.

//QUESTIONS//

//*1: Declare the variable message and initialize it with the value "hello, typescript!". Infer the type of message using type inference.
let message="hello,typescript!";

//*2: Write a function calculate area that takes the length and width parameter of type number and return their theit product . Infer the return typeof the function using type inference.
function calculateArea(length: number, width: number) {
  return length * width;
}

let area = calculateArea(5, 4);
console.log(area);

