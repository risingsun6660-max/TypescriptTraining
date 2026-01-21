// import {Calculator} from './calcClassModule'

// var calc = new Calculator();
// console.log(calc.add(2,3));


//import aliasing
// import {Calculator as Calcu} from './calcClassModule'

// var calc = new Calcu();
// console.log(calc.add(2,3));

//Default export
import Calculator1, {Calculator as Calcu} from './calcClassModule'

var calc = new Calcu();
console.log(calc.add(2,3));

var calc1 = new Calculator1();
console.log(calc1.multiply(2,3));