"use strict";
// import {add,sub} from './calc'
Object.defineProperty(exports, "__esModule", { value: true });
// console.log(add(10,20));
// console.log(sub(30,20));
//import aliasing
// import {add as sum,sub as s,multiply as m} from './calc'
// console.log(sum(10,20));
// console.log(s(30,20));
// console.log(m(3,4));
//to import all the functions at once
// import * as calc from './calc'
// console.log(calc.add(10,20));
//default export
var calc_1 = require("./calc");
console.log((0, calc_1.default)(20, 20));
