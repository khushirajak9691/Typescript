//OPTIONAL AND DEFAULT PARAMETERS______________
//function call
const greet1=(name:string,id:number)=>{
  return`welcome ${name} and your id is ${id}`

};
//function call
const emp = greet1("khushi",1);
console.log(emp);

/*Default parameter_*/
const greet2=(name:string,id:number = 1)=>{
  return`welcome ${name} and your id is ${id}`

};
//function call
const emp1 = greet2("khushi");
console.log(emp1);

/*OPTIONAL PARAMETER_______*/
const greet3=(name:string,id?:number)=>{
  return`welcome ${name}`

};
//function call
const emp3 = greet3("khushi");
console.log(emp3);
