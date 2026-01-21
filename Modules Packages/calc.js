"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.add = add;
exports.sub = sub;
exports.multiply = multiply;
exports.default = mod;
function add(num1, num2) {
    return num1 + num2;
}
function sub(num1, num2) {
    return num1 - num2;
}
//export keyword also can be used to the above function directly
function multiply(num1, num2) {
    return num1 * num2;
}
//default export
function mod(num1, num2) {
    return num1 % num2;
}
