"use strict";
// import {Calculator} from './calcClassModule'
Object.defineProperty(exports, "__esModule", { value: true });
// var calc = new Calculator();
// console.log(calc.add(2,3));
//import aliasing
// import {Calculator as Calcu} from './calcClassModule'
// var calc = new Calcu();
// console.log(calc.add(2,3));
//Default export
var calcClassModule_1 = require("./calcClassModule");
var calc = new calcClassModule_1.Calculator();
console.log(calc.add(2, 3));
var calc1 = new calcClassModule_1.default();
console.log(calc1.multiply(2, 3));
