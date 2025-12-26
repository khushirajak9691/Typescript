//Any and unknown____________________
//____________________________________________
//ANY______________________________
//________________________________
/* any type is the most flexible type in typescript. it essentially turns off all the type checking for the varibles or expression it is  applied too*/

// let myFavnumber:any=15;
// myFavnumber="khushi";
// let ismyNum=true;

//_________________________
//UNKNOWN TYPE_____________
//_________________________
//the unknown type is a safer alternative to any because it stil enforces type checking and type safety.
//variables of type unknown can hold values of any type,but you must perform type checks or type assertion before using them in specific ways.
let num1:unknown;
num1=15;
num1="khushi";
num1=true;

if(typeof  num1==="number"){
  console.log(num1+5);
}else if(typeof num1==="boolean"){
console.log(num1);
}