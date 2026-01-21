//let x:string = prompt("Enter any number");

//console.log(x+3);//as prompt returns a string concatination is done here

//let y:number = parseInt(prompt("Enter any number"));
//console.log(y+3);

//let z:number = parseFloat(prompt("Enter any number"));
//console.log(z+3);


//toString()

let courses = ["Angular","Java","Python"];
//console.log(courses);
//console.log(courses.toString());

let myBool = false;
let r:string = myBool.toString();
//console.log(r);


//Object Casting

interface Employee{
    id:number;
}

let e1:Employee;

let e2 = {id:123, name:"john"};

e1=e2;

console.log(e1);


//e2 = e1;//not possible as e1 doent have name attribute